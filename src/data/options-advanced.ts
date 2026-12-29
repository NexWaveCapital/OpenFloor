/**
 * Worked examples for the advanced options lessons: a volatility surface, hedged straddles, a book of
 * positions, gamma exposure, hedges, earnings trades and a put-selling test. Every price is a
 * Black-Scholes value for made-up inputs and every path is simulated. Figures quoted in lessons are
 * pinned in tests/options-advanced.test.ts.
 */
import { normal, TRADING_DAYS } from '../lib/backtest';
import { rng } from '../lib/marketdata';
import type { Leg } from '../lib/options';
import { payoff } from '../lib/options';
import { blackScholes, daysToYears, normPdf, type OptionType } from '../lib/pricing';
import { maxDrawdown, mean, quantile, stdev } from '../lib/risk';

const RATE = 0.04;
const last = <T>(xs: T[]) => xs[xs.length - 1]!;
const cents = (x: number) => Math.round(x * 100) / 100;

/** Price and Greeks per share for an option on a $100 stock at a 4% rate. */
export const option = (type: OptionType, strike: number, days: number, vol: number, spot = 100) => blackScholes({ type, spot, strike, years: daysToYears(days), vol, rate: RATE });

/** A leg priced to the cent with the shared inputs: a $100 stock, 25% volatility, 30 days. */
const leg = (side: Leg['side'], kind: 'call' | 'put', strike: number, quantity = 1, days = 30, vol = 0.25): Leg => ({ side, kind, strike, quantity, premium: cents(option(kind, strike, days, vol).price) });

/* ---- Multi-leg analysis: a broken-wing call butterfly ---- */

export const BROKEN_WING: Leg[] = [leg('long', 'call', 100), leg('short', 'call', 105, 2), leg('long', 'call', 112)];

/* ---- Volatility trading: a long straddle, delta-hedged once a day ---- */

export const HEDGED = { strike: 100, implied: 0.25, days: 21 } as const;

/** Profit or loss per share, day by day, of one hedged straddle. Time is counted in trading days, and the hedge is reset at each close. */
export function hedgedStraddle(realized: number, rand: () => number): number[] {
  const { strike, implied, days } = HEDGED;
  const value = (spot: number, left: number) => {
    const at = (type: OptionType) => blackScholes({ type, spot, strike, years: left / TRADING_DAYS, vol: implied, rate: 0 });
    const c = at('call');
    const p = at('put');
    return { price: c.price + p.price, delta: c.delta + p.delta };
  };
  let spot = 100;
  let now = value(spot, days);
  const pnl = [0];
  for (let t = 1; t <= days; t++) {
    const step = realized / Math.sqrt(TRADING_DAYS);
    const next = spot * Math.exp(-(step ** 2) / 2 + step * normal(rand));
    const after = value(next, days - t);
    pnl.push(last(pnl) + after.price - now.price - now.delta * (next - spot));
    spot = next;
    now = after;
  }
  return pnl;
}

export function hedgedMany(realized: number, { runs = 2000, seed = 5 } = {}) {
  const rand = rng(seed);
  const finals = Array.from({ length: runs }, () => last(hedgedStraddle(realized, rand))).sort((a, b) => a - b);
  return { mean: mean(finals), low: quantile(finals, 0.05), high: quantile(finals, 0.95), winners: finals.filter((x) => x > 0).length / runs };
}

/* ---- Skew and term structure ---- */

/** Hypothetical 30-day implied volatility by strike, steeper on the downside as in index options. */
export function skewVol(strike: number, spot = 100): number {
  const x = Math.log(strike / spot);
  return 0.25 - 0.5 * x + 1.6 * x * x;
}

/** Strike and volatility at which an option has the given delta on the skew above. */
export function strikeAtDelta(type: OptionType, delta: number): { strike: number; vol: number } {
  let [lo, hi] = [70, 130];
  for (let i = 0; i < 60; i++) {
    const k = (lo + hi) / 2;
    // Both call and put deltas fall as the strike rises.
    if (option(type, k, 30, skewVol(k)).delta > delta) lo = k;
    else hi = k;
  }
  return { strike: (lo + hi) / 2, vol: skewVol((lo + hi) / 2) };
}

/** At-the-money implied volatility by days to expiration in a calm market and under stress. */
export const TERM_DAYS = [7, 30, 60, 90, 180, 365] as const;
export const TERM = { calm: [0.15, 0.17, 0.182, 0.19, 0.203, 0.21], stressed: [0.48, 0.38, 0.335, 0.31, 0.275, 0.25] } as const;

/** Volatility implied for the period between two expirations. */
export function forwardVol(near: number, nearDays: number, far: number, farDays: number): number {
  return Math.sqrt((far ** 2 * farDays - near ** 2 * nearDays) / (farDays - nearDays));
}

/* ---- Portfolio Greeks: options on four underlyings ---- */

export interface BookLine {
  name: string;
  spot: number;
  beta: number;
  vol: number;
  days: number;
  legs: { kind: 'call' | 'put' | 'stock'; quantity: number; strike?: number }[];
}
export const BOOK_INDEX = 600;
/** Quantities are contracts, or shares for stock. Negative numbers are short. */
export const BOOK: BookLine[] = [
  { name: 'Index fund', spot: 600, beta: 1, vol: 0.17, days: 45, legs: [{ kind: 'put', strike: 570, quantity: -4 }, { kind: 'put', strike: 550, quantity: 4 }] },
  { name: 'Chip maker', spot: 150, beta: 1.8, vol: 0.45, days: 30, legs: [{ kind: 'stock', quantity: 200 }, { kind: 'call', strike: 165, quantity: -2 }] },
  { name: 'Bank', spot: 60, beta: 1.1, vol: 0.28, days: 60, legs: [{ kind: 'call', strike: 60, quantity: 10 }] },
  { name: 'Utility', spot: 80, beta: 0.4, vol: 0.18, days: 30, legs: [{ kind: 'call', strike: 80, quantity: -5 }, { kind: 'put', strike: 80, quantity: -5 }] },
];

function lineValue(line: BookLine, spot: number, vol: number) {
  let [value, delta, gamma, theta, vega] = [0, 0, 0, 0, 0];
  for (const l of line.legs) {
    if (l.kind === 'stock') {
      value += l.quantity * spot;
      delta += l.quantity;
      continue;
    }
    const g = blackScholes({ type: l.kind, spot, strike: l.strike!, years: daysToYears(line.days), vol, rate: RATE });
    const n = l.quantity * 100;
    value += n * g.price;
    delta += n * g.delta;
    gamma += n * g.gamma;
    theta += n * g.theta;
    vega += n * g.vega;
  }
  return { value, delta, gamma, theta, vega };
}

export function bookGreeks() {
  const rows = BOOK.map((line) => {
    const g = lineValue(line, line.spot, line.vol);
    return { name: line.name, ...g, betaDelta: (g.delta * line.beta * line.spot) / BOOK_INDEX, dollarsPerPercent: g.delta * line.beta * line.spot * 0.01, vega30: g.vega * Math.sqrt(30 / line.days) };
  });
  const sum = (pick: (r: (typeof rows)[number]) => number) => rows.reduce((s, r) => s + pick(r), 0);
  return { rows, theta: sum((r) => r.theta), vega: sum((r) => r.vega), vega30: sum((r) => r.vega30), betaDelta: sum((r) => r.betaDelta), dollarsPerPercent: sum((r) => r.dollarsPerPercent) };
}

/** Full revaluation of the book for an index move, with each stock moving by its beta and every volatility shifting by `volShift`. */
export function stress(move: number, volShift: number): number {
  return BOOK.reduce((s, line) => s + lineValue(line, line.spot * (1 + line.beta * move), Math.max(line.vol + volShift, 0.01)).value - lineValue(line, line.spot, line.vol).value, 0);
}
export const stressByLine = (move: number, volShift: number) => BOOK.map((line) => ({ name: line.name, pnl: lineValue(line, line.spot * (1 + line.beta * move), Math.max(line.vol + volShift, 0.01)).value - lineValue(line, line.spot, line.vol).value }));

/* ---- Gamma exposure from an index option chain ---- */

export const GEX = { spot: 6000, days: 10 } as const;
/** Open interest by strike, in contracts, with the implied volatility of each strike. */
export const GEX_CHAIN = [
  { strike: 5700, calls: 300, puts: 5200, vol: 0.225 },
  { strike: 5800, calls: 600, puts: 6500, vol: 0.2 },
  { strike: 5900, calls: 1500, puts: 6000, vol: 0.178 },
  { strike: 6000, calls: 4300, puts: 4500, vol: 0.158 },
  { strike: 6100, calls: 7500, puts: 1500, vol: 0.143 },
  { strike: 6200, calls: 6700, puts: 600, vol: 0.133 },
  { strike: 6300, calls: 4000, puts: 200, vol: 0.13 },
] as const;

/** Whether dealers are assumed to be long (+1) or short (−1) the calls and the puts that customers hold. */
export type DealerSign = { calls: 1 | -1; puts: 1 | -1 };
export const USUAL_SIGN: DealerSign = { calls: 1, puts: -1 };
export const SHORT_BOTH: DealerSign = { calls: -1, puts: -1 };

/** Dollars of the index that dealers must trade for a 1% move, by strike, under a sign assumption. */
export function gammaExposure(spot: number = GEX.spot, sign: DealerSign = USUAL_SIGN) {
  const rows = GEX_CHAIN.map((r) => {
    const { gamma } = blackScholes({ type: 'call', spot, strike: r.strike, years: daysToYears(GEX.days), vol: r.vol, rate: RATE });
    const dollars = gamma * 100 * spot * spot * 0.01;
    return { strike: r.strike, gamma, calls: sign.calls * r.calls * dollars, puts: sign.puts * r.puts * dollars, net: (sign.calls * r.calls + sign.puts * r.puts) * dollars };
  });
  return { rows, total: rows.reduce((s, r) => s + r.net, 0) };
}

/** Index level at which total gamma exposure changes sign. */
export function zeroGamma(sign: DealerSign = USUAL_SIGN): number | null {
  for (let s = 5600; s < 6400; s++) {
    if (gammaExposure(s, sign).total < 0 !== gammaExposure(s + 1, sign).total < 0) return s + 1;
  }
  return null;
}

/* ---- Hedging a stock portfolio with index options ---- */

export const PROTECT = { value: 240_000, beta: 1.1, index: 600, days: 90, contracts: 4, dividend: 0.013 } as const;
const INDEX_VOLS: Record<number, number> = { 570: 0.205, 510: 0.275, 645: 0.135 };
const indexOption = (type: OptionType, strike: number) => cents(blackScholes({ type, spot: PROTECT.index, strike, years: daysToYears(PROTECT.days), vol: INDEX_VOLS[strike]!, rate: RATE, dividendYield: PROTECT.dividend }).price);
const indexLeg = (side: Leg['side'], kind: 'call' | 'put', strike: number): Leg => ({ side, kind, strike, quantity: PROTECT.contracts, premium: indexOption(kind, strike) });

export const PROTECTION: Record<'put' | 'spread' | 'collar', Leg[]> = {
  put: [indexLeg('long', 'put', 570)],
  spread: [indexLeg('long', 'put', 570), indexLeg('short', 'put', 510)],
  collar: [indexLeg('long', 'put', 570), indexLeg('short', 'call', 645)],
};

/** Result of the $240,000 portfolio at expiration for an index move, alone, hedged, or with a share of it sold for cash. */
export function protectedOutcome(move: number, sell = 0.25) {
  const stocks = PROTECT.value * PROTECT.beta * move;
  const at = PROTECT.index * (1 + move);
  return { stocks, put: stocks + payoff(PROTECTION.put, at), spread: stocks + payoff(PROTECTION.spread, at), collar: stocks + payoff(PROTECTION.collar, at), lessStock: stocks * (1 - sell) };
}

/** Ten years of quarterly put protection against holding less stock, over many simulated index paths. */
export function protectionOverTime({ runs = 1000, seed = 9, quarters = 40, held = 0.7 } = {}) {
  const rand = rng(seed);
  const premium = (indexOption('put', 570) / PROTECT.index);
  const out = { stock: [] as number[], put: [] as number[], less: [] as number[] };
  const depth = { stock: [] as number[], put: [] as number[], less: [] as number[] };
  for (let i = 0; i < runs; i++) {
    const path = { stock: [1], put: [1], less: [1] };
    for (let q = 0; q < quarters; q++) {
      // A mostly calm market with an occasional sharp fall, so that returns have a fat left tail.
      const crash = rand() < 0.035;
      const r = Math.exp((crash ? -0.2 : 0.027) + (crash ? 0.08 : 0.072) * normal(rand)) - 1;
      path.stock.push(last(path.stock) * (1 + r));
      path.put.push((last(path.put) * (1 + Math.max(r, -0.05))) / (1 + premium));
      path.less.push(last(path.less) * (1 + held * r + (1 - held) * (RATE / 4)));
    }
    for (const k of ['stock', 'put', 'less'] as const) {
      out[k].push(last(path[k]) ** (4 / quarters) - 1);
      depth[k].push(maxDrawdown(path[k]).depth);
    }
  }
  const row = (k: 'stock' | 'put' | 'less') => ({ perYear: mean(out[k]), drawdown: mean(depth[k]) });
  return { premium, stock: row('stock'), put: row('put'), less: row('less') };
}

/* ---- Earnings: four trades the evening before a report ---- */

export const EARNINGS = { normal: 0.3, front: 0.6, frontDays: 7, backDays: 35 } as const;

/** One standard deviation of the earnings move, taken out of the front implied volatility. */
export function eventMove(): number {
  const { normal: base, front, frontDays } = EARNINGS;
  return Math.sqrt((front ** 2 * frontDays - base ** 2 * (frontDays - 1)) / 365);
}
/** Implied volatility of the later expiration before the report: one event spread over more days. */
export function backVol(): number {
  const { normal: base, backDays } = EARNINGS;
  return Math.sqrt((eventMove() ** 2 * 365 + base ** 2 * (backDays - 1)) / backDays);
}

const near = (side: Leg['side'], kind: 'call' | 'put', strike: number): Leg => ({ ...leg(side, kind, strike, 1, EARNINGS.frontDays, EARNINGS.front), days: EARNINGS.frontDays });
export const EARNINGS_TRADES: Record<'straddle' | 'condor' | 'spread' | 'calendar', Leg[]> = {
  straddle: [near('long', 'call', 100), near('long', 'put', 100)],
  condor: [near('long', 'put', 85), near('short', 'put', 92), near('short', 'call', 108), near('long', 'call', 115)],
  spread: [near('long', 'call', 100), near('short', 'call', 108)],
  calendar: [near('short', 'call', 100), { ...leg('long', 'call', 100, 1, EARNINGS.backDays, backVol()), days: EARNINGS.backDays }],
};

/** Average result the next morning if one-day moves have the given standard deviation. */
export function morningAverage(legs: Leg[], sd: number): number {
  const n = 1200;
  let ev = 0;
  for (let i = 0; i < n; i++) {
    const z = -6 + (12 * (i + 0.5)) / n;
    ev += normPdf(z) * (12 / n) * nextMorning(legs, Math.exp(sd * z - (sd * sd) / 2) - 1);
  }
  return ev;
}

/** Profit or loss in dollars the next morning, with every option back at normal volatility. */
export function nextMorning(legs: Leg[], move: number): number {
  return legs.reduce((s, l) => {
    const value = option(l.kind as OptionType, l.strike, l.days! - 1, EARNINGS.normal, 100 * (1 + move)).price;
    return s + (l.side === 'long' ? 1 : -1) * (value - l.premium) * l.quantity * 100;
  }, 0);
}

/* ---- Risk and reward modelling: an iron condor under different views of volatility ---- */

export const CONDOR: Leg[] = [leg('long', 'put', 90), leg('short', 'put', 95), leg('short', 'call', 105), leg('long', 'call', 110)];

/** A distribution of the price in 30 days: a weighted mix of lognormal pieces, each with its own yearly volatility. */
export type View = { weight: number; vol: number }[];
/** Usually quieter than 25%, with a small chance of a very large move. */
export const FAT_TAILS: View = [
  { weight: 0.92, vol: 0.2 },
  { weight: 0.08, vol: 0.58 },
];

/** The same strikes without the two protective wings. */
export const STRANGLE: Leg[] = [leg('short', 'put', 95), leg('short', 'call', 105)];

/** Average result and its standard deviation, chance of a profit, average win and loss, and the average of the worst 1% of outcomes, held to expiration. */
export function expectation(legs: Leg[], view: View) {
  const t = daysToYears(30);
  const n = 4000;
  const outcomes: { p: number; pnl: number }[] = [];
  for (const { weight, vol } of view) {
    const s = vol * Math.sqrt(t);
    for (let i = 0; i < n; i++) {
      const z = -8 + (16 * (i + 0.5)) / n;
      outcomes.push({ p: weight * normPdf(z) * (16 / n), pnl: payoff(legs, 100 * Math.exp(RATE * t - (s * s) / 2 + s * z)) });
    }
  }
  const total = (keep: (pnl: number) => boolean) => outcomes.reduce((a, o) => (keep(o.pnl) ? { p: a.p + o.p, sum: a.sum + o.p * o.pnl } : a), { p: 0, sum: 0 });
  const all = total(() => true);
  const wins = total((x) => x > 0);
  const losses = total((x) => x <= 0);
  let [room, tail] = [0.01, 0];
  for (const o of [...outcomes].sort((a, b) => a.pnl - b.pnl)) {
    const p = Math.min(o.p, room);
    tail += p * o.pnl;
    room -= p;
    if (room <= 0) break;
  }
  const deviation = Math.sqrt(outcomes.reduce((a, o) => a + o.p * (o.pnl - all.sum) ** 2, 0));
  return { ev: all.sum, deviation, win: wins.p, averageWin: wins.sum / wins.p, averageLoss: losses.sum / losses.p, worstPercent: tail / 0.01, sd: Math.sqrt(view.reduce((s, v) => s + v.weight * v.vol ** 2, 0)) };
}

/* ---- Strategy backtest: selling a put every month ---- */

export const PUT_TEST = { years: 10, month: 21, strike: 0.96, calmYears: 5 } as const;

/** Ten years of closes with an implied volatility for each day: quiet at first, with a fast fall in the second half. */
export function putMarket(seed = 2) {
  const rand = rng(seed);
  const closes = [100];
  const vols = [0.15];
  let vol = 0.13;
  const crash = Math.round(TRADING_DAYS * 7.3);
  for (let t = 1; t <= PUT_TEST.years * TRADING_DAYS; t++) {
    const falling = t > crash && t <= crash + 22;
    const usual = falling ? 0.5 : t > PUT_TEST.calmYears * TRADING_DAYS ? 0.15 : 0.12;
    vol += (falling ? 0.25 : 0.03) * (usual - vol) + 0.004 * normal(rand);
    vol = Math.max(vol, 0.08);
    const drift = falling ? -2.8 : 0.1;
    closes.push(last(closes) * Math.exp((drift - vol ** 2 / 2) / TRADING_DAYS + (vol / Math.sqrt(TRADING_DAYS)) * normal(rand)));
    // Options are priced a little above the volatility that has just been realized.
    vols.push(vol + 0.02);
  }
  return { closes, vols };
}

/** Extra implied volatility of a put 4% below the price. */
export const PUT_SKEW = 0.025;

/**
 * Sells one cash-secured put a month and holds it to expiration. `fill` is the share of the option's
 * price lost to the spread; `offset` moves every entry by some days; `days` cuts the test short.
 */
export function sellPuts({ closes, vols }: ReturnType<typeof putMarket>, { fill = 0, offset = 0, days = closes.length - 1, strike = PUT_TEST.strike as number } = {}) {
  const equity = [1];
  const results: number[] = [];
  const years = PUT_TEST.month / TRADING_DAYS;
  const interest = RATE * years;
  for (let t = offset; t + PUT_TEST.month <= days; t += PUT_TEST.month) {
    const k = closes[t]! * strike;
    const premium = blackScholes({ type: 'put', spot: closes[t]!, strike: k, years, vol: vols[t]! + PUT_SKEW, rate: RATE }).price * (1 - fill);
    const r = (premium - Math.max(k - closes[t + PUT_TEST.month]!, 0)) / k;
    results.push(r);
    equity.push(last(equity) * (1 + r + interest));
  }
  const n = results.length;
  const total = equity.slice(1).map((e, i) => e / equity[i]! - 1);
  return { equity, results, months: n, perYear: last(equity) ** (12 / n) - 1, winRate: results.filter((r) => r > 0).length / n, worst: Math.min(...results), best: Math.max(...results), drawdown: maxDrawdown(equity).depth, sharpe: ((mean(total) - interest) / stdev(total)) * Math.sqrt(12) };
}

/** The index itself over the same months. */
export function holdMonths({ closes }: ReturnType<typeof putMarket>, days = closes.length - 1) {
  const equity = closes.slice(0, days + 1).filter((_, i) => i % PUT_TEST.month === 0).map((c) => c / closes[0]!);
  const r = equity.slice(1).map((e, i) => e / equity[i]! - 1);
  return { equity, perYear: last(equity) ** (12 / r.length) - 1, drawdown: maxDrawdown(equity).depth, sharpe: ((mean(r) - (RATE * PUT_TEST.month) / TRADING_DAYS) / stdev(r)) * Math.sqrt(12) };
}
