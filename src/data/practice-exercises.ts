/**
 * Exercises for the downloadable practice data. Every answer, and every wrong answer that a common
 * mistake leads to, is worked out here from the files themselves, exactly as a reader would do it.
 * The page then recognises a mistake by its result.
 */
import { crossoverPosition, holdSignal, runRules, type EquityResult } from '../lib/backtest';
import { readCsv, SESSION_BARS, type PriceBar, type Row } from '../lib/practice-data';
import { bootstrap } from '../lib/resample';
import { maxDrawdown, mean, quantile } from '../lib/risk';
import { rng } from '../lib/marketdata';
import { WALK } from './futures-testing';
import { datasetCsv, INDEX_FUTURE } from './practice-data';
import { COST, GRID } from './testing-examples';

export interface Outcome {
  value: number;
  /** A result this close to `value` counts as the same. */
  tolerance: number;
  /** What a reader who got this number did, right or wrong. */
  note: string;
}

export interface Exercise {
  id: string;
  /** Lesson this belongs to, as section/slug. */
  lesson: string;
  title: string;
  /** Ids of the files it needs. */
  files: string[];
  /** The least you need to solve it. */
  needs: 'Spreadsheet' | 'Program';
  goal: string;
  steps: string[];
  /** Label of the answer box, with the unit. */
  answerLabel: string;
  example: string;
  right: Outcome;
  mistakes: Outcome[];
  /** Shown when the number matches nothing. */
  hint: string;
  /** The worked answer behind "Show the answer". */
  answer: string;
}

const last = <T>(xs: T[]) => xs[xs.length - 1]!;
const rows = (id: string) => readCsv(datasetCsv(id));
const column = (table: Row[], name: string) => table.map((r) => Number(r[name]));
const whole = (n: number) => Math.round(n).toLocaleString('en-US');
const usd = (n: number) => `${n < 0 ? '−' : ''}$${whole(Math.abs(n))}`;
const fixed = (n: number, d = 2) => `${n < 0 ? '−' : ''}${Math.abs(n).toFixed(d)}`;
const pct = (n: number, d = 1) => `${fixed(n * 100, d)}%`;

/* ---- Moving averages on the market with trends ---- */

const WARMUP = 50;
const trend = rows('trend');
const closes = column(trend, 'Close');
const opens = column(trend, 'Open');
const grow = (e: EquityResult) => 10_000 * last(e.equity);

function crossover(fast: number, slow: number) {
  const signal = crossoverPosition(closes, fast, slow);
  const run = (position: number[], cost: number = COST, from = WARMUP) => holdSignal(closes, position, { from, cost });
  const right = run(signal);
  return {
    right,
    noCost: grow(run(signal, 0)),
    /** The rule sees a close before it has happened: day i is decided by the close of day i. */
    lookAhead: grow(run([...signal.slice(1), 0])),
    lookAheadNoCost: grow(run([...signal.slice(1), 0], 0)),
    dayLate: grow(run([0, ...signal.slice(0, -1)])),
    costTenTimes: grow(run(signal, COST * 10)),
    fromStart: grow(run(signal, COST, 0)),
    /** Costs on purchases only. */
    halfCosts: (() => {
      let equity = 10_000;
      for (let i = WARMUP; i < closes.length - 1; i++) {
        const before = i > WARMUP ? signal[i - 1]! : 0;
        equity *= 1 + signal[i]! * (closes[i + 1]! / closes[i]! - 1) - Math.max(signal[i]! - before, 0) * COST;
      }
      return equity;
    })(),
    /** Orders filled at the open of the next day (`lag` 1) or, by mistake, of the signal day itself (0). */
    atOpen: (lag: 0 | 1, cost: number = COST) => {
      let equity = 10_000;
      let held = 0;
      for (let i = WARMUP; i < closes.length - lag; i++) {
        const day = i + lag;
        equity *= 1 + held * (opens[day]! / closes[day - 1]! - 1);
        equity *= 1 - Math.abs(signal[i]! - held) * cost;
        held = signal[i]!;
        equity *= 1 + held * (closes[day]! / opens[day]! - 1);
      }
      return equity;
    },
  };
}

const slowRule = crossover(10, 50);
const fastRule = crossover(3, 15);
const buyHold = grow(holdSignal(closes, closes.map(() => 1), { from: WARMUP }));

/* ---- The search on the market with no pattern ---- */

const random = column(rows('random'), 'Close');
const PAIRS = GRID.fast.flatMap((fast) => GRID.slow.map((slow) => ({ fast, slow })));
function search(short: boolean) {
  return PAIRS.map(({ fast, slow }) => {
    const position = crossoverPosition(random, fast, slow, short);
    const sharpe = (from: number, to: number) => holdSignal(random, position, { from, to }).sharpe;
    return { fast, slow, first: sharpe(GRID.from, GRID.split), second: sharpe(GRID.split, GRID.to), all: sharpe(GRID.from, GRID.to) };
  });
}
type Scored = ReturnType<typeof search>[number];
const bestBy = (list: Scored[], key: 'first' | 'second' | 'all') => list.reduce((a, b) => (b[key] > a[key] ? b : a));
const both = search(true);
const chosen = bestBy(both, 'first');

/* ---- Walk-forward ---- */

const walkCloses = column(rows('walk'), 'Close');
const FIRST_TEST = WALK.warmup + WALK.train;
const YEARS = 8;
function walk({ short = true, peek = false, cost = WALK.cost as number } = {}) {
  const traded = new Array<number>(walkCloses.length).fill(0);
  const picks: string[] = [];
  for (let y = 0; y < YEARS; y++) {
    const start = FIRST_TEST + y * WALK.test;
    const [from, to] = peek ? [start, start + WALK.test] : [start - WALK.train, start];
    let best = { sharpe: -Infinity, position: [] as number[], name: '' };
    for (const f of WALK.fast) {
      for (const s of WALK.slow) {
        const position = crossoverPosition(walkCloses, f, s, short);
        const { sharpe } = holdSignal(walkCloses, position, { from, to, cost });
        if (sharpe > best.sharpe) best = { sharpe, position, name: `${f}/${s}` };
      }
    }
    picks.push(best.name);
    for (let i = start; i < start + WALK.test; i++) traded[i] = best.position[i]!;
  }
  return { ...holdSignal(walkCloses, traded, { from: FIRST_TEST, to: FIRST_TEST + YEARS * WALK.test, cost }), picks };
}
const walked = walk();
const hindsight = Math.max(
  ...WALK.fast.flatMap((f) => WALK.slow.map((s) => last(holdSignal(walkCloses, crossoverPosition(walkCloses, f, s, true), { from: FIRST_TEST, to: FIRST_TEST + YEARS * WALK.test, cost: WALK.cost }).equity))),
);

/* ---- Rolling futures ---- */

const crude = rows('crude');
const roll = (() => {
  const names = [...new Set(crude.map((r) => r.Contract!))];
  const price = new Map(crude.map((r) => [`${r.Contract}|${r.Date}`, Number(r.Price)]));
  let from = crude[0]!.Date!;
  let holder = 0;
  for (const name of names) {
    const end = crude.find((r) => r.Contract === name && r.DaysLeft === '0')!.Date!;
    holder += price.get(`${name}|${end}`)! - price.get(`${name}|${from}`)!;
    from = end;
  }
  const raw = price.get(`${last(names)}|${from}`)! - price.get(`${names[0]}|${crude[0]!.Date}`)!;
  return { holder, raw, rolls: names.length - 1, step: (raw - holder) / (names.length - 1) };
})();

/* ---- Resampling ---- */

const results = column(rows('trades'), 'ResultR');
const sixty = results.slice(0, 60);
const boot = bootstrap(sixty);
const boot300 = bootstrap(results);
/** Largest fall of the running total, in R. */
function fall(xs: number[]): number {
  let [sum, peak, worst] = [0, 0, 0];
  for (const x of xs) {
    sum += x;
    peak = Math.max(peak, sum);
    worst = Math.max(worst, peak - sum);
  }
  return worst;
}
/** The same trades in a new order, without repeating any. */
const shuffled = (() => {
  const rand = rng(1);
  const falls = Array.from({ length: 10_000 }, () => {
    const xs = [...sixty];
    for (let i = xs.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [xs[i], xs[j]] = [xs[j]!, xs[i]!];
    }
    return fall(xs);
  });
  return quantile(falls.sort((a, b) => a - b), 0.95);
})();

/* ---- Buying the losers among 400 companies ---- */

const months = rows('companies');
const members = rows('company-list');
const ids = members.map((c) => c.Company!);
const survivors = members.filter((c) => c.StatusAtEnd === 'Listed').map((c) => c.Company!);
const priceOf = (m: number, id: string) => (months[m]![id] === '' ? null : Number(months[m]![id]));
const perYear = (growth: number, n: number) => growth ** (12 / n) - 1;
function losers(list: string[], { most = false, keepLast = true } = {}) {
  const lastMonth = new Map(members.map((c) => [c.Company!, months.findIndex((r) => r.Date === c.LastMonth)]));
  const failed = new Set(members.filter((c) => c.StatusAtEnd === 'Delisted').map((c) => c.Company!));
  const at = (m: number, id: string) => (!keepLast && failed.has(id) && m === lastMonth.get(id) ? null : priceOf(m, id));
  let equity = 1;
  for (let m = 12; m < months.length - 1; m++) {
    const live = list.filter((id) => at(m, id) !== null && at(m + 1, id) !== null);
    const ranked = live.map((id) => ({ id, change: at(m, id)! / at(m - 12, id)! })).sort((a, b) => (most ? b.change - a.change : a.change - b.change));
    equity *= 1 + mean(ranked.slice(0, Math.round(live.length / 10)).map(({ id }) => at(m + 1, id)! / at(m, id)! - 1));
  }
  return perYear(equity, months.length - 13);
}
function holdCompanies(list: string[]) {
  let equity = 1;
  for (let m = 0; m < months.length - 1; m++) {
    const live = list.filter((id) => priceOf(m, id) !== null && priceOf(m + 1, id) !== null);
    equity *= 1 + mean(live.map((id) => priceOf(m + 1, id)! / priceOf(m, id)! - 1));
  }
  return perYear(equity, months.length - 1);
}
const losersAll = losers(ids);
const losersLeft = losers(survivors);

/* ---- Selling puts ---- */

const puts = rows('puts');
const index = column(puts, 'Close');
const MONTH = 21;
function sellPuts({ strike = 96, lost = 0.1, start = 0, end = index.length - 1, interest = 0.04 / 12 } = {}) {
  let equity = 1;
  const equities = [1];
  for (let i = start; i + MONTH <= end; i += MONTH) {
    const k = Number(puts[i]![`Strike${strike}`]);
    const got = Number(puts[i]![`Put${strike}`]) * (1 - lost);
    equity *= 1 + (got - Math.max(k - index[i + MONTH]!, 0)) / k + interest;
    equities.push(equity);
  }
  return { perYear: perYear(equity, equities.length - 1), drawdown: maxDrawdown(equities).depth };
}
const putRule = sellPuts();
const starts = Array.from({ length: MONTH }, (_, start) => sellPuts({ start }).perYear);

/* ---- Opening range breakout ---- */

const TICK = INDEX_FUTURE.tick;
const TRIP_COST = 5;
const sessions = (() => {
  const all: PriceBar[] = rows('sessions').map((r) => ({ o: Number(r.Open), h: Number(r.High), l: Number(r.Low), c: Number(r.Close), v: Number(r.Volume) }));
  return Array.from({ length: all.length / SESSION_BARS }, (_, s) => all.slice(s * SESSION_BARS, (s + 1) * SESSION_BARS));
})();
/** Result in dollars per contract of the first breakout of each day, held to the stop or the close. */
function openingRange({ cost = TRIP_COST, stop = true, fill = 'next' as 'next' | 'signal' | 'level' } = {}) {
  const out: number[] = [];
  for (const bars of sessions) {
    const high = Math.max(...bars.slice(0, 6).map((b) => b.h));
    const low = Math.min(...bars.slice(0, 6).map((b) => b.l));
    const stopFor = (side: 1 | -1) => (!stop ? side * -1e9 : side === 1 ? low - TICK : high + TICK);
    if (fill === 'next') {
      const [t] = runRules(bars, {
        maxTrades: 1,
        enter: (i) => {
          if (i < 6) return null;
          const side = bars[i]!.c > high ? 1 : bars[i]!.c < low ? -1 : null;
          return side && { side, stop: stopFor(side) };
        },
      });
      if (t) out.push((t.exitPrice - t.entryPrice) * t.side * INDEX_FUTURE.pointValue - cost);
      continue;
    }
    const i = bars.findIndex((b, k) => k >= 6 && k < SESSION_BARS - (fill === 'signal' ? 1 : 0) && (fill === 'signal' ? b.c > high || b.c < low : b.h > high || b.l < low));
    if (i < 0) continue;
    const side = (fill === 'signal' ? bars[i]!.c > high : bars[i]!.h > high) ? 1 : -1;
    const entry = fill === 'signal' ? bars[i]!.o : side === 1 ? high : low;
    const hit = bars.slice(i).some((b) => (side === 1 ? b.l <= stopFor(1) : b.h >= stopFor(-1)));
    out.push(((hit ? stopFor(side) : last(bars).c) - entry) * side * INDEX_FUTURE.pointValue - cost);
  }
  return { total: out.reduce((a, b) => a + b, 0), trades: out.length, wins: out.filter((x) => x > 0).length };
}
const breakout = openingRange();

/* ---- The exercises ---- */

const DOLLARS = 15;
const near = (value: number, note: string, tolerance: number): Outcome => ({ value, note, tolerance });

export const EXERCISES: Exercise[] = [
  {
    id: 'slow-rule',
    lesson: 'strategies/backtesting-basics',
    title: 'Repeat the worked test',
    files: ['trend'],
    needs: 'Spreadsheet',
    goal: 'Own the index while its 10-day average is above its 50-day average, and hold cash otherwise. Find out what $10,000 becomes.',
    steps: [
      'Work out the 10-day and the 50-day average of the closing prices.',
      'Start with $10,000 at the close of the 51st day, which is row 52 of a spreadsheet.',
      'At each close, compare the averages. If the 10-day average is higher, own the index over the next day, from this close to the next.',
      'Subtract 0.10% of the account each time the position changes, in or out.',
    ],
    answerLabel: 'Final value in dollars',
    example: '12,345',
    right: near(grow(slowRule.right), 'This matches the lesson. The signal uses only prices known at the time, and every change pays its cost.', DOLLARS),
    mistakes: [
      near(slowRule.noCost, 'The rule is right, but no costs were subtracted. Take off 0.10% at each of the 56 position changes.', DOLLARS),
      near(slowRule.halfCosts, 'Costs were charged on purchases only. Selling costs 0.10% too.', DOLLARS),
      near(slowRule.costTenTimes, 'You charged 1% per change. The cost is 0.10%, which is 0.001 in a formula.', DOLLARS),
      near(slowRule.lookAhead, 'This is look-ahead bias. The position for a day was decided with that same day’s close. Move the signal one row down.', DOLLARS),
      near(slowRule.lookAheadNoCost, 'Two things went wrong: a day’s own close decides the position held during that day (look-ahead bias), and there are no costs.', DOLLARS),
      near(slowRule.dayLate, 'The signal is acted on one day too late. The close of day 100 decides the position from that close to the close of day 101.', DOLLARS),
      near(buyHold, 'This is buying and holding from the 51st day. It is the benchmark, so keep it for comparison.', DOLLARS),
      near(10_000 * (last(closes) / closes[0]!), 'This is buying and holding from the first day. Start on the 51st, when both averages exist, and apply the rule.', DOLLARS),
      near(slowRule.atOpen(1), 'You filled the orders at the next day’s open. That is sound, and exercise 3 is about it. The lesson’s test fills at the close.', DOLLARS),
    ],
    hint: 'Check that you start on row 52, that both averages end on the row of the signal, and that costs apply to each change.',
    answer: `<strong>${usd(grow(slowRule.right))}</strong>, or ${pct(slowRule.right.annualReturn)} a year, with ${slowRule.right.changes} position changes and a largest drawdown of ${pct(slowRule.right.maxDrawdown, 0)}. Buying and holding from the same day gives ${usd(buyHold)}.`,
  },
  {
    id: 'fast-rule',
    lesson: 'strategies/backtesting-basics',
    title: 'Trade faster and pay for it',
    files: ['trend'],
    needs: 'Spreadsheet',
    goal: 'Run the same test with a 3-day and a 15-day average, and see what the extra trades cost.',
    steps: [
      'Change the two averages to 3 and 15 days. Keep the start on the 51st day, so that the results can be compared.',
      'Count the position changes of both rules.',
      'Work out the final value with the 0.10% cost and again without it.',
    ],
    answerLabel: 'Final value after costs, in dollars',
    example: '12,345',
    right: near(grow(fastRule.right), `The rule now trades ${fastRule.right.changes} times, and it ends behind buying and holding.`, DOLLARS),
    mistakes: [
      near(fastRule.noCost, 'This is the result before costs. Subtract 0.10% at each position change.', DOLLARS),
      near(fastRule.halfCosts, 'Costs were charged on purchases only. Selling costs 0.10% too.', DOLLARS),
      near(fastRule.costTenTimes, 'You charged 1% per change. The cost is 0.10%, which is 0.001 in a formula.', DOLLARS),
      near(fastRule.lookAhead, 'This is look-ahead bias: a day’s own close decides the position held during that day. Move the signal one row down.', DOLLARS),
      near(fastRule.lookAheadNoCost, 'This is the line with the error in the lesson’s second chart. A day’s own close decides the position held during that day, and there are no costs.', DOLLARS),
      near(fastRule.dayLate, 'The signal is acted on one day too late. Each close decides the position up to the next close.', DOLLARS),
      near(fastRule.fromStart, 'You began trading as soon as the 15-day average existed. Start on the 51st day, as in the first exercise.', DOLLARS),
      near(fastRule.atOpen(1), 'You filled the orders at the next day’s open, which is the next exercise. Here, fill at the close that gives the signal.', DOLLARS),
    ],
    hint: 'Change only the two averages in your first test. The start day and the cost stay the same.',
    answer: `<strong>${usd(grow(fastRule.right))}</strong> after costs and ${usd(fastRule.noCost)} before. The ${fastRule.right.changes} position changes, against ${slowRule.right.changes} for the slower rule, turn a result ahead of buying and holding (${usd(buyHold)}) into one behind it.`,
  },
  {
    id: 'next-open',
    lesson: 'strategies/backtesting-basics',
    title: 'Fill at the next open',
    files: ['trend'],
    needs: 'Spreadsheet',
    goal: 'Nobody can work out an average from the closing price and still trade at that price. Test the 3-day and 15-day rule with a more careful fill.',
    steps: [
      'Read the signal at the close, as before.',
      'Buy or sell at the open of the next day.',
      'On the day of a purchase you earn the move from open to close. On the day of a sale you earn the move from the last close to the open.',
      'Keep the 0.10% cost and the start on the 51st day.',
    ],
    answerLabel: 'Final value after costs, in dollars',
    example: '12,345',
    right: near(fastRule.atOpen(1), 'Waiting for the open costs this rule part of the move it reacts to.', DOLLARS),
    mistakes: [
      near(fastRule.atOpen(1, 0), 'The fills are right, and the costs are missing. Subtract 0.10% at each position change.', DOLLARS),
      near(fastRule.atOpen(0), 'You traded at the open of the day that gave the signal. That open came hours before the close you used. Move the fill to the next row.', DOLLARS),
      near(fastRule.atOpen(0, 0), 'You traded at the open of the day that gave the signal, before the close you used was known, and left out the costs.', DOLLARS),
      near(grow(fastRule.right), 'This is the result with fills at the close. Use the next day’s open.', DOLLARS),
      near(slowRule.atOpen(1), 'This is right for the 10-day and 50-day rule. Use 3 and 15 days here.', DOLLARS),
    ],
    hint: 'Treat each day in two parts: last close to open with the old position, then open to close with the new one.',
    answer: `<strong>${usd(fastRule.atOpen(1))}</strong>, against ${usd(grow(fastRule.right))} with fills at the close. For the slower 10-day and 50-day rule the same change gives ${usd(slowRule.atOpen(1))} instead of ${usd(grow(slowRule.right))}: a little better, by chance. A rule that depends on exact fills is fragile.`,
  },
  {
    id: 'best-of-80',
    lesson: 'strategies/overfitting-and-curve-fitting',
    title: 'Find a winner in random prices',
    files: ['random'],
    needs: 'Program',
    goal: 'Search for the best pair of averages on prices that contain no pattern. Then see how the winner does on days you kept back.',
    steps: [
      'Test 80 pairs: fast averages of 5, 10, 15 and so on to 50 days, slow averages of 60, 80, 100 and so on to 200 days. Be long when the fast one is higher and short otherwise. Ignore costs.',
      `The first part is the daily returns of days ${GRID.from + 2} to ${whole(GRID.split + 1)}. For each pair, work out the Sharpe ratio: average daily return ÷ standard deviation × √252.`,
      'Pick the pair with the highest Sharpe ratio in the first part.',
      `Work out that pair’s Sharpe ratio on the rest, days ${whole(GRID.split + 2)} to ${whole(GRID.to + 1)}.`,
    ],
    answerLabel: 'Sharpe ratio of the winner in the second part',
    example: '0.50',
    right: near(chosen.second, 'It is as good as nothing. The winner of 80 tests had no skill to carry forward.', 0.015),
    mistakes: [
      near(chosen.first, 'This is the winner’s score in the first part, which was used to choose it. Now score the same pair on the second part.', 0.025),
      near(bestBy(both, 'second').second, 'This is the best score in the second part. You chose the pair with data that should have been kept back.', 0.025),
      near(bestBy(both, 'all').second, 'You chose the pair on all the days. Choose on the first part only.', 0.025),
      near(bestBy(search(false), 'first').second, 'Your rule holds cash when the fast average is lower. In this test it goes short.', 0.025),
    ],
    hint: 'Check the two date ranges, and that the position decided at one close earns the return of the next day.',
    answer: `<strong>${fixed(chosen.second)}</strong>. The winner is the ${chosen.fast} and ${chosen.slow}-day pair, with a Sharpe ratio of ${fixed(chosen.first)} in the first part. ${both.filter((g) => g.first > 0).length} of the 80 pairs made money there, on prices drawn by chance.`,
  },
  {
    id: 'losers',
    lesson: 'stocks/backtesting',
    title: 'Buy the losers, with the failures included',
    files: ['companies', 'company-list'],
    needs: 'Program',
    goal: 'Every month, buy the 10% of companies that fell the most over the past year. Measure what survivorship bias adds to the result.',
    steps: [
      'Start with the 13th month end, the first with a year of history.',
      'Rank the companies that still trade by their price change over the past 12 months, and buy the lowest 10% in equal amounts. Round to a whole number of companies.',
      'Hold them for one month, then rank again. If a company is delisted during the month, its last price is your result.',
      'Repeat this to the end, without costs, and turn the total into a return per year. Then run it again on the companies that are still listed at the end.',
    ],
    answerLabel: 'Return per year with every company, in %',
    example: '3.2',
    right: near(losersAll * 100, `With survivors only, the same rule shows ${pct(losersLeft)} a year.`, 0.1),
    mistakes: [
      near(losersLeft * 100, 'This is the result on survivors only. You left out the 33 companies that failed.', 0.045),
      near(losers(ids, { keepLast: false }) * 100, 'The final loss of delisted companies is missing. Their last price is what holders got back, so count the fall to it.', 0.1),
      near(losers(ids, { most: true }) * 100, 'You bought the companies that rose the most. Sort the other way.', 0.11),
      near(holdCompanies(ids) * 100, 'This is what holding every company earns. It is the benchmark for the rule.', 0.1),
      near(holdCompanies(survivors) * 100, 'This is what holding only the survivors earns. Include the failed companies, and apply the rule.', 0.1),
    ],
    hint: 'A company can be bought in a month if it has a price that month and in the next one. The change over 12 months needs the price 12 rows higher.',
    answer: `<strong>${pct(losersAll)} a year</strong>, against ${pct(holdCompanies(ids))} for holding every company. On survivors only the rule seems to earn ${pct(losersLeft)}, against ${pct(holdCompanies(survivors))}. The bias turns a rule that loses to the market into one that beats it.`,
  },
  {
    id: 'sell-puts',
    lesson: 'options/options-strategy-backtesting',
    title: 'Sell a put every month at a realistic price',
    files: ['puts'],
    needs: 'Spreadsheet',
    goal: 'Sell a cash-secured put 4% below the index every 21 trading days for ten years, and lose 10% of the premium to the spread.',
    steps: [
      'On the first day, sell the put with the strike in the column Strike96. You receive 90% of the price in Put96.',
      'Go 21 rows down. If the index is below the strike, the put costs you the difference. Otherwise it expires worthless.',
      'The month’s return is (premium received − loss at expiration) ÷ strike, plus 4% ÷ 12 of interest on the cash.',
      'Sell the next put on that same day. After 120 months, compound the returns and turn them into a return per year.',
    ],
    answerLabel: 'Return per year, in %',
    example: '3.2',
    right: near(putRule.perYear * 100, 'The spread takes away almost a third of the return above the interest.', 0.06),
    mistakes: [
      near(sellPuts({ lost: 0 }).perYear * 100, 'You received the full theoretical price. Take off 10% for the spread.', 0.06),
      near(sellPuts({ lost: 0.2 }).perYear * 100, 'This is the result when 20% of the price is lost. Use 10%.', 0.06),
      near(sellPuts({ interest: 0 }).perYear * 100, 'The interest on the cash is missing. Add 4% ÷ 12 each month.', 0.06),
      near(sellPuts({ end: 1260 }).perYear * 100, 'You stopped after five years. The crash comes later, so this result shows the income without the cost.', 0.06),
      near(sellPuts({ strike: 100 }).perYear * 100, 'You sold the put at the money. Use Strike96 and Put96.', 0.06),
      near(sellPuts({ strike: 92 }).perYear * 100, 'You sold the put 8% below the index. Use Strike96 and Put96.', 0.06),
      near(perYear(last(index) / index[0]!, 120) * 100, 'This is what the index itself earned. Compare your result with it.', 0.06),
      near(mean(starts) * 100, 'This is the average over all 21 possible starting days. It is the better test, and the lesson explains why. The question asks for a start on day 1.', 0.06),
    ],
    hint: 'There are 120 sales, on rows 2, 23, 44 and so on. Each one is settled 21 rows further down.',
    answer: `<strong>${pct(putRule.perYear)} a year</strong> with a largest drawdown of ${pct(putRule.drawdown)}. At the full theoretical price it would be ${pct(sellPuts({ lost: 0 }).perYear)}. Try the other 20 starting days as well: results run from ${pct(Math.min(...starts))} to ${pct(Math.max(...starts))} a year.`,
  },
  {
    id: 'roll',
    lesson: 'futures/backtesting-and-statistical-validation',
    title: 'Join twelve futures contracts',
    files: ['crude'],
    needs: 'Spreadsheet',
    goal: 'Hold one contract of simulated crude oil for a year, moving to the next contract each month. Find out what the holder earned.',
    steps: [
      'Buy SIM01 on the first day. Hold it to its last day, when DaysLeft is 0.',
      'That day, sell it and buy SIM02 at that day’s price for SIM02. Repeat until SIM12 expires.',
      'For each contract, take the price when sold minus the price when bought. Add up the twelve results.',
      'Compare the sum with the last price of SIM12 minus the first price of SIM01.',
    ],
    answerLabel: 'Result in dollars a barrel, with a minus sign for a loss',
    example: '1.23',
    right: near(roll.holder, `That is a loss of about ${usd(Math.round(-roll.holder * 100) * 10)} on a contract of 1,000 barrels, in a year in which the joined chart barely moved.`, 0.045),
    mistakes: [
      near(roll.raw, 'This is what you get from joining the prices as they traded. It leaves out the jump at each roll, which the holder paid.', 0.045),
      near(-roll.holder, 'The size is right, and the sign is not. The holder paid more for each new contract, so this is a loss.', 0.045),
      near(roll.holder - roll.step, 'You counted twelve rolls. There are eleven: the last contract is not replaced.', 0.045),
      near(roll.holder + roll.step, 'You counted ten rolls. There are eleven, one after each contract except the last.', 0.045),
      near(roll.raw + roll.rolls * roll.step, 'You added the jumps at the rolls. The new contract costs more, so the holder loses them.', 0.045),
      near(roll.holder * 1000, 'This is the result for a contract of 1,000 barrels. Enter it per barrel.', 15),
    ],
    hint: 'On each roll day there are two prices: one for the contract you sell and one for the contract you buy.',
    answer: `<strong>${fixed(roll.holder)} dollars a barrel</strong>. Joined as they traded, the prices gain ${fixed(roll.raw)}. The difference is ${roll.rolls} rolls at ${fixed(roll.step)} each.`,
  },
  {
    id: 'walk-forward',
    lesson: 'futures/backtesting-and-statistical-validation',
    title: 'Run a walk-forward test',
    files: ['walk'],
    needs: 'Program',
    goal: 'Each year, choose the best of 25 pairs of averages on the past three years and trade it for the next year.',
    steps: [
      'Use fast averages of 5, 10, 20, 30 and 40 days and slow ones of 60, 90, 120, 150 and 200 days. Be long when the fast one is higher and short otherwise.',
      `Skip the first ${WALK.warmup} daily returns. Choose the pair with the highest Sharpe ratio on the next ${WALK.train}, days ${WALK.warmup + 2} to ${FIRST_TEST + 1}, after costs of 0.01% for each side traded. Going from long to short trades two.`,
      `Trade that pair for the next ${WALK.test} days. Then move forward by ${WALK.test} days, choose again, and repeat until you have eight years.`,
      'Join the eight test years and see what $100 becomes.',
    ],
    answerLabel: 'Final value of $100, in dollars',
    example: '123',
    right: near(100 * last(walked.equity), 'Each year was traded with settings chosen before it began.', 0.9),
    mistakes: [
      near(100 * hindsight, 'This is the best single pair over the eight test years. You only know which one that is afterward.', 0.9),
      near(100 * last(walk({ peek: true }).equity), 'You chose each pair on the year in which you traded it. Choose on the three years before.', 0.9),
      near(100 * last(walk({ short: false }).equity), 'This is what buying and holding gives, and almost what the rule gives without short positions. Go short when the fast average is lower.', 0.9),
    ],
    hint: 'Check that each training window ends on the day before its test year begins, and that a position earns the return of the day after the signal.',
    answer: `<strong>${usd(100 * last(walked.equity))}</strong>, with a largest drawdown of ${pct(walked.maxDrawdown, 0)}. The pairs chosen are ${walked.picks.slice(0, -1).join(', ')} and ${last(walked.picks)}. The best single pair, known only afterward, would have made ${usd(100 * hindsight)}.`,
  },
  {
    id: 'resample',
    lesson: 'futures/backtesting-and-statistical-validation',
    title: 'How deep could the drawdown go?',
    files: ['trades'],
    needs: 'Program',
    goal: 'Resample a list of 60 trades to see which drawdowns the same strategy could have produced.',
    steps: [
      'Take the first 60 trades of the file.',
      'Draw 60 trades from them at random. The same trade may be drawn more than once.',
      'Add up the results one by one and note the largest fall from a high point of the running total, which starts at 0.',
      'Do this 10,000 times and sort the results. Take the drawdown that only 5% of the lists exceed.',
    ],
    answerLabel: 'Drawdown exceeded by one list in twenty, in R',
    example: '9.9',
    right: near(boot.drawdown.high, `Random draws differ, so anything close to ${fixed(boot.drawdown.high, 1)} is fine. The original list never fell more than ${fixed(fall(sixty), 1)}R.`, 0.5),
    mistakes: [
      near(boot.drawdown.median, 'This is about the middle of the results, and also close to the drawdown of the original list. Take the level that only one list in twenty exceeds.', 0.6),
      near(shuffled, 'It looks as if you shuffled the 60 trades. Draw with repetition, so that a list can hold more losers than the original.', 0.4),
      near(boot300.drawdown.high, 'It looks as if you used all 300 trades. Use the first 60.', 0.4),
    ],
    hint: 'Draw with repetition, count the start at 0 as a high point, and take the 95th percentile.',
    answer: `<strong>About ${fixed(boot.drawdown.high, 1)}R</strong>. The middle value is ${fixed(boot.drawdown.median, 1)}R, and ${pct(boot.lossShare, 0)} of the lists lose money. Repeat it with all 300 trades: the average per trade then lies between ${fixed(boot300.average.low)}R and ${fixed(boot300.average.high)}R in 90% of the lists, against ${fixed(boot.average.low)}R and ${fixed(boot.average.high)}R with 60.`,
  },
  {
    id: 'opening-range',
    lesson: 'futures/backtesting-and-statistical-validation',
    title: 'Test an opening range breakout',
    files: ['sessions'],
    needs: 'Program',
    goal: `Trade the first breakout from the opening half hour in ${INDEX_FUTURE.sessions} sessions, with fills and costs you could have had.`,
    steps: [
      'The opening range is the high and low of the first six bars, 9:30 to 10:00.',
      'Wait for the first bar after that to close outside the range. Trade in that direction at the open of the next bar. Take one trade a day at most.',
      'Place the stop one tick (0.25) beyond the other side of the range. If a bar touches it, you are out at the stop price. Otherwise, leave at the close of the 15:55 bar.',
      'One point is $5. Subtract $5 per round trip for fees and slippage, and add up all days for one contract.',
    ],
    answerLabel: 'Total result in dollars',
    example: '−1,234',
    right: near(breakout.total, `About a third of the days in this market were built to trend, so a breakout rule should do well here.`, 2),
    mistakes: [
      near(openingRange({ cost: 0 }).total, 'The trades are right, and the costs are missing. Subtract $5 for each round trip.', 2),
      near(openingRange({ fill: 'signal' }).total, 'You entered at the open of the bar that gave the signal, five minutes before its close was known. Enter at the open of the next bar.', 2),
      near(openingRange({ fill: 'signal', cost: 0 }).total, 'You entered at the open of the bar that gave the signal, before its close was known, and left out the costs.', 2),
      near(openingRange({ fill: 'level' }).total, 'You entered as soon as price touched the edge of the range. This rule waits for a close outside it.', 2),
      near(openingRange({ fill: 'level', cost: 0 }).total, 'You entered as soon as price touched the edge of the range, and left out the costs. This rule waits for a close outside it.', 2),
      near(openingRange({ stop: false }).total, 'The stop is missing. Leave at the stop price if a bar touches it.', 2),
      near(openingRange({ stop: false, cost: 0 }).total, 'The stop and the costs are missing.', 2),
      near(breakout.total / INDEX_FUTURE.pointValue, 'This is the result in points. Multiply by $5.', 2),
    ],
    hint: 'Start each day afresh, check only one breakout a day, and compare closes with the range, not highs and lows.',
    answer: `<strong>${usd(breakout.total)}</strong> for one contract: ${breakout.trades} trades, of which ${breakout.wins} made money. Before costs it is ${usd(openingRange({ cost: 0 }).total)}, so $5 a trade takes more than a third of the profit. Entering five minutes too early, at the open of the signal bar, would show ${usd(openingRange({ fill: 'signal' }).total)}.`,
  },
];
