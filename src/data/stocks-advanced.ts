/**
 * Worked examples for the advanced stock lessons: breadth, sectors, relative strength, correlation,
 * valuation, earnings, portfolios, survivorship and a complete trading system. All prices are
 * synthetic and seeded, and every company is fictional. Figures quoted in lessons are pinned in
 * tests/stocks-advanced.test.ts.
 */
import { normal, TRADING_DAYS } from '../lib/backtest';
import { dcf, income, multiples } from '../lib/fundamentals';
import { rng } from '../lib/marketdata';
import { correlation, maxDrawdown, mean, stdev, tradeStats } from '../lib/risk';
import { BALANCE, CASH_FLOW, INCOME, MARKET } from './example-company';

const last = <T>(xs: T[]) => xs[xs.length - 1]!;
const average = (xs: number[], i: number, n: number) => xs.slice(i - n + 1, i + 1).reduce((s, x) => s + x, 0) / n;

/* ---- Market breadth: an index carried by its five largest companies ---- */

/** The index has 100 members, and day 0 is preceded by enough history for a 50-day average. */
export const BREADTH = { members: 100, giants: 5, warmup: 60, turn: 80, days: 160 } as const;

/**
 * One hundred stocks. For the first 80 days all of them drift up. After that only the five largest
 * keep rising and the other 95 drift down, so the cap-weighted index hides what the average stock does.
 */
export function breadthMarket(seed = 5) {
  const rand = rng(seed);
  const { members, giants, warmup, turn, days } = BREADTH;
  const total = warmup + days + 1;
  const daily = (x: number) => x / Math.sqrt(TRADING_DAYS);
  const closes: number[][] = Array.from({ length: members }, () => [100]);
  for (let t = 1; t < total; t++) {
    const market = daily(0.11) * normal(rand);
    for (let k = 0; k < members; k++) {
      const late = t > warmup + turn;
      const drift = k < giants ? (late ? 0.5 : 0.22) : late ? -0.24 : 0.22;
      closes[k]!.push(closes[k]![t - 1]! * Math.exp(drift / TRADING_DAYS + market + daily(0.24) * normal(rand)));
    }
  }
  // The five giants start with 40% of the index between them; the other 95 share the rest equally.
  const cap = Array.from({ length: members }, (_, k) => (k < giants ? 0.4 / giants : 0.6 / (members - giants)));
  const day = Array.from({ length: days + 1 }, (_, i) => i + warmup);
  const base = warmup;
  const weighted = day.map((t) => 100 * cap.reduce((s, w, k) => s + (w * closes[k]![t]!) / closes[k]![base]!, 0));
  const equal = [100];
  for (let i = 1; i < day.length; i++) equal.push(equal[i - 1]! * (1 + mean(closes.map((c) => c[day[i]!]! / c[day[i]! - 1]! - 1))));
  const advancers = day.map((t) => closes.filter((c) => c[t]! > c[t - 1]!).length);
  let line = 0;
  const adLine = advancers.map((a, i) => (i === 0 ? 0 : (line += a - (members - a))));
  const above50 = day.map((t) => (100 * closes.filter((c) => c[t]! > average(c, t, 50)).length) / members);
  const window = (c: number[], t: number) => c.slice(t - 50, t);
  const highs = day.map((t) => closes.filter((c) => c[t]! > Math.max(...window(c, t))).length);
  const lows = day.map((t) => closes.filter((c) => c[t]! < Math.min(...window(c, t))).length);
  const change = (from: number, to: number) => closes.map((c) => c[base + to]! / c[base + from]! - 1);
  return { weighted, equal, advancers, adLine, above50, highs, lows, change };
}

/* ---- Sector rotation: the same ranking rule in two kinds of market ---- */

export const SECTORS = { count: 8, months: 180, lookback: 6, hold: 2, cost: 0.001 } as const;

/**
 * Monthly returns of eight sectors. With `persistence` above zero, a sector's lead over the others
 * tends to continue for a while; at zero, last month says nothing about next month.
 */
export function sectorReturns(persistence: number, seed = 8): number[][] {
  const rand = rng(seed);
  const lead = new Array<number>(SECTORS.count).fill(0);
  const spread = 0.009;
  return Array.from({ length: SECTORS.months }, () => {
    const market = 0.007 + 0.042 * normal(rand);
    return lead.map((_, k) => {
      const shock = normal(rand);
      lead[k] = persistence * lead[k]! + (persistence ? Math.sqrt(1 - persistence ** 2) * spread * shock : 0);
      return market + lead[k]! + 0.022 * normal(rand);
    });
  });
}

/** Holds the best sectors by past return, chosen at each month end, against an equal mix of all of them. */
export function rotate(returns: number[][], { lag = 0 } = {}) {
  const { lookback, hold, cost } = SECTORS;
  const equity = [1];
  const mix = [1];
  let held: number[] = [];
  let traded = 0;
  for (let m = lookback + lag; m < returns.length; m++) {
    const score = returns[0]!.map((_, k) => returns.slice(m - lag - lookback, m - lag).reduce((p, r) => p * (1 + r[k]!), 1));
    const next = score.map((s, k) => [s, k] as const).sort((a, b) => b[0] - a[0]).slice(0, hold).map(([, k]) => k);
    const changed = next.filter((k) => !held.includes(k)).length / hold;
    traded += changed;
    const r = mean(next.map((k) => returns[m]![k]!)) - (held.length ? 2 : 1) * changed * cost;
    equity.push(last(equity) * (1 + r));
    mix.push(last(mix) * (1 + mean(returns[m]!)));
    held = next;
  }
  const years = (equity.length - 1) / 12;
  const perYear = (e: number[]) => last(e) ** (1 / years) - 1;
  return { equity, mix, years, rotation: perYear(equity), equalMix: perYear(mix), turnover: traded / years, drawdown: maxDrawdown(equity).depth, mixDrawdown: maxDrawdown(mix).depth };
}

/* ---- Relative strength: how much of it is only beta? ---- */

export const RS = { days: 126, turn: 84 } as const;

/** An index that rises for 84 days and falls for 42, with two stocks: one only amplifies it, one has a lead of its own. */
export function relativeStrength(seed = 1) {
  const rand = rng(seed);
  const index = [100];
  const amplifier = [50];
  const leader = [50];
  for (let t = 1; t <= RS.days; t++) {
    const m = (t <= RS.turn ? 0.0016 : -0.0026) + 0.006 * normal(rand);
    index.push(index[t - 1]! * (1 + m));
    amplifier.push(amplifier[t - 1]! * (1 + 1.7 * m + 0.004 * normal(rand)));
    leader.push(leader[t - 1]! * (1 + 0.8 * m + 0.0011 + 0.006 * normal(rand)));
  }
  const line = (s: number[]) => s.map((p, i) => (100 * (p / s[0]!)) / (index[i]! / index[0]!));
  const move = (s: number[], from: number, to: number) => s[to]! / s[from]! - 1;
  return { index, amplifier, leader, rsAmplifier: line(amplifier), rsLeader: line(leader), move };
}

/* ---- Correlation between stocks in calm and rough markets ---- */

export const CORRELATION_NAMES = ['Bank A', 'Bank B', 'Bank C', 'Software A', 'Software B', 'Software C', 'Utility A', 'Utility B', 'Utility C'] as const;

/** Nine stocks in three industries. Only the market's own volatility changes between calm and rough. */
export function correlationSample(marketVol: number, { seed = 6, days = 250 } = {}) {
  const rand = rng(seed);
  const beta = [1.1, 1.2, 1.0, 1.3, 1.2, 1.4, 0.5, 0.6, 0.5];
  const day = (x: number) => x / Math.sqrt(TRADING_DAYS);
  const industryVol = [0.14, 0.16, 0.12];
  const returns: number[][] = beta.map(() => []);
  for (let t = 0; t < days; t++) {
    const m = day(marketVol) * normal(rand);
    const ind = industryVol.map((v) => day(v) * normal(rand));
    beta.forEach((b, k) => returns[k]!.push(b * m + ind[Math.floor(k / 3)]! + day(k < 6 ? 0.2 : 0.12) * normal(rand)));
  }
  const matrix = returns.map((a) => returns.map((b) => correlation(a, b)));
  const pairs = (test: (i: number, j: number) => boolean) => {
    const xs: number[] = [];
    matrix.forEach((row, i) => row.forEach((c, j) => j > i && test(i, j) && xs.push(c)));
    return mean(xs);
  };
  const same = (i: number, j: number) => Math.floor(i / 3) === Math.floor(j / 3);
  return { matrix, all: pairs(() => true), sameIndustry: pairs(same), otherIndustry: pairs((i, j) => !same(i, j)) };
}

/* ---- Riverbend Tools: cost of capital, returns on capital and scenario values ---- */

const YEAR3 = INCOME[2]!;
const SHEET = BALANCE[1]!;
export const CAPITAL = { riskFree: 0.04, premium: 0.05, beta: 1.1, debtRate: 0.055 } as const;

export function costOfCapital(o: { riskFree: number; premium: number; beta: number; debtRate: number } = CAPITAL) {
  const equity = MARKET.price * MARKET.sharesOutstanding;
  const debt = SHEET.shortTermDebt + SHEET.longTermDebt;
  const tax = income(YEAR3).taxRate;
  const costOfEquity = o.riskFree + o.beta * o.premium;
  const costOfDebt = o.debtRate * (1 - tax);
  const equityShare = equity / (equity + debt);
  return { equity, debt, tax, costOfEquity, costOfDebt, equityShare, wacc: equityShare * costOfEquity + (1 - equityShare) * costOfDebt };
}

export function returnOnCapital() {
  const i = income(YEAR3);
  const profit = i.operatingIncome * (1 - i.taxRate);
  const capital = SHEET.equity + SHEET.shortTermDebt + SHEET.longTermDebt - SHEET.cash;
  return { profit, capital, roic: profit / capital };
}

const FREE_CASH_FLOW = 74.8;
const BASE = { baseCashFlow: FREE_CASH_FLOW, growth: 0.1, years: 5, terminalGrowth: 0.03, discountRate: 0.09, netDebt: 80, shares: 50 };
export const baseCase = () => dcf(BASE);
/** The base case with stock-based pay treated as a real cost. */
export const afterStockPay = () => dcf({ ...BASE, baseCashFlow: FREE_CASH_FLOW - CASH_FLOW.stockCompensation });

export const SCENARIO_CASES = [
  { label: 'Weak', probability: 0.3, growth: 0.04, terminalGrowth: 0.02, discountRate: 0.095 },
  { label: 'Middle', probability: 0.5, growth: 0.1, terminalGrowth: 0.03, discountRate: 0.09 },
  { label: 'Strong', probability: 0.2, growth: 0.17, terminalGrowth: 0.035, discountRate: 0.09 },
] as const;

export function scenarioValues() {
  const rows = SCENARIO_CASES.map((c) => ({ ...c, value: dcf({ ...BASE, growth: c.growth, terminalGrowth: c.terminalGrowth, discountRate: c.discountRate }).perShare }));
  return { rows, expected: rows.reduce((s, r) => s + r.probability * r.value, 0) };
}

/** The multiple of year 5 EBITDA that the terminal value amounts to, against today's multiple. */
export function terminalCheck() {
  const ebitda = income(YEAR3).ebitda * 1.1 ** 5;
  return { ebitda, implied: baseCase().terminalValue / ebitda, today: multiples(MARKET, YEAR3, SHEET, CASH_FLOW).evToEbitda };
}

/** Value per share when growth of 10% lasts for a given number of years before it drops to 3%. */
export const valueByGrowthYears = (years: number) => dcf({ ...BASE, years }).perShare;

/** Accruals: the part of net income that did not arrive as cash, as a share of average assets. */
export function accrualRatio() {
  const assets = (b: (typeof BALANCE)[number]) => b.cash + b.receivables + b.inventory + b.otherCurrentAssets + b.propertyPlantEquipment + b.goodwillIntangibles;
  const operating = 126.8;
  return (CASH_FLOW.netIncome - operating) / ((assets(BALANCE[0]!) + assets(SHEET)) / 2);
}

/* ---- Riverbend's next quarter, for the earnings lesson ---- */

export interface Quarter {
  revenue: number;
  costOfGoodsSold: number;
  operatingExpenses: number;
  interest: number;
  taxRate: number;
  shares: number;
}
export const QUARTERS = {
  yearAgo: { revenue: 230, costOfGoodsSold: 134.6, operatingExpenses: 67.4, interest: 2.4, taxRate: 0.2, shares: 50 },
  estimate: { revenue: 255, costOfGoodsSold: 146.6, operatingExpenses: 72.9, interest: 2, taxRate: 0.2, shares: 50 },
  actual: { revenue: 262, costOfGoodsSold: 154.1, operatingExpenses: 74.4, interest: 2, taxRate: 0.12, shares: 49 },
} satisfies Record<string, Quarter>;

export function quarter(q: Quarter) {
  const operatingIncome = q.revenue - q.costOfGoodsSold - q.operatingExpenses;
  const pretax = operatingIncome - q.interest;
  return { grossMargin: 1 - q.costOfGoodsSold / q.revenue, operatingIncome, operatingMargin: operatingIncome / q.revenue, pretax, eps: (pretax * (1 - q.taxRate)) / q.shares };
}
/** The reported quarter with the tax rate and share count that analysts had assumed. */
export const cleanEps = () => quarter({ ...QUARTERS.actual, taxRate: QUARTERS.estimate.taxRate, shares: QUARTERS.estimate.shares }).eps;

/* ---- Five holdings for the portfolio lesson ---- */

export const HOLDINGS = {
  names: ['Software company', 'Chip maker', 'Bank', 'Food producer', 'Utility'],
  vols: [0.35, 0.45, 0.28, 0.18, 0.16],
  corr: [
    [1, 0.65, 0.4, 0.2, 0.15],
    [0.65, 1, 0.4, 0.15, 0.1],
    [0.4, 0.4, 1, 0.25, 0.2],
    [0.2, 0.15, 0.25, 1, 0.45],
    [0.15, 0.1, 0.2, 0.45, 1],
  ],
};

/* ---- Survivorship: what a test sees if failed companies are missing ---- */

export const SURVIVAL = { companies: 400, months: 120, lookback: 12, group: 0.1, floor: 3 } as const;

export interface Company {
  /** Month-end prices up to the last month of trading. */
  prices: number[];
  failed: boolean;
  /** Shares outstanding, in millions, for ranking by size. */
  shares: number;
}

/** Four hundred companies over ten years. One whose price falls below $3 is delisted, and its holders lose most of the rest. */
export function companies(seed = 2): Company[] {
  const rand = rng(seed);
  const market = Array.from({ length: SURVIVAL.months }, () => 0.006 + 0.04 * normal(rand));
  return Array.from({ length: SURVIVAL.companies }, () => {
    const start = 12 + rand() * 48;
    const drift = 0.0085 * normal(rand);
    const own = 0.07 + rand() * 0.07;
    const shares = 20 + rand() * 180;
    const prices = [start];
    for (const m of market) {
      const p = last(prices) * Math.exp(drift + m - own ** 2 / 2 + own * normal(rand));
      if (p < SURVIVAL.floor) {
        prices.push(p * 0.3);
        return { prices, failed: true, shares };
      }
      prices.push(p);
    }
    return { prices, failed: false, shares };
  });
}

/** Equal amounts in every company still trading, reset each month. Returns the growth of $1. */
export function holdAll(list: Company[]): number[] {
  const equity = [1];
  for (let m = 0; m < SURVIVAL.months; m++) {
    const live = list.filter((c) => c.prices.length > m + 1);
    equity.push(last(equity) * (1 + mean(live.map((c) => c.prices[m + 1]! / c.prices[m]! - 1))));
  }
  return equity;
}

/** Each month, buys the 10% of companies that fell most over the past year. */
export function buyLosers(list: Company[]): number[] {
  const equity = [1];
  for (let m = SURVIVAL.lookback; m < SURVIVAL.months; m++) {
    const live = list.filter((c) => c.prices.length > m + 1);
    const ranked = [...live].sort((a, b) => a.prices[m]! / a.prices[m - SURVIVAL.lookback]! - b.prices[m]! / b.prices[m - SURVIVAL.lookback]!);
    const picks = ranked.slice(0, Math.round(live.length * SURVIVAL.group));
    equity.push(last(equity) * (1 + mean(picks.map((c) => c.prices[m + 1]! / c.prices[m]! - 1))));
  }
  return equity;
}

export const yearly = (equity: number[]) => last(equity) ** (12 / (equity.length - 1)) - 1;

/** The 40 largest companies, chosen at the start or, by mistake, at the end of the test. */
export function largest(list: Company[], when: 'start' | 'end'): Company[] {
  const size = (c: Company) => c.shares * (when === 'start' ? c.prices[0]! : c.failed ? 0 : last(c.prices));
  return [...list].sort((a, b) => size(b) - size(a)).slice(0, 40);
}

/* ---- A complete trading system on sixty simulated stocks ---- */

export const SYSTEM = {
  stocks: 60,
  sectors: 6,
  days: 252 * 9,
  /** Highest close of this many days for an entry, and the average used by the market filter. */
  entry: 100,
  filter: 200,
  /** The stop trails the highest close by this many average daily moves. */
  stopMoves: 6,
  moveDays: 20,
  risk: 0.005,
  maxPositions: 12,
  maxPerSector: 3,
  maxWeight: 0.15,
  cost: 0.001,
} as const;

/**
 * Closes of sixty stocks and their index. With `trends`, the market has long rising and shorter falling
 * phases and each stock has spells in which it drifts up or down for some months. Without them, every
 * day is an independent draw around the same average, so past prices say nothing about the next move.
 */
export function systemMarket(seed = 5, { trends = true } = {}) {
  const rand = rng(seed);
  const { stocks, sectors, days } = SYSTEM;
  const closes = Array.from({ length: stocks }, () => [20 + rand() * 80]);
  const spell: number[] = Array.from({ length: stocks }, () => (rand() < 0.5 ? 1 : -1));
  const index = [100];
  let tide = 1;
  const d = (x: number) => x / Math.sqrt(TRADING_DAYS);
  for (let t = 1; t < days; t++) {
    if (rand() < 1 / (tide > 0 ? 420 : 130)) tide = -tide;
    const phase = trends ? (tide > 0 ? { drift: 0.17, vol: 0.13 } : { drift: -0.2, vol: 0.22 }) : { drift: 0.08, vol: 0.15 };
    const m = phase.drift / TRADING_DAYS + d(phase.vol) * normal(rand);
    const ind = Array.from({ length: sectors }, () => d(0.1) * normal(rand));
    let sum = 0;
    for (let k = 0; k < stocks; k++) {
      if (rand() < 1 / 110) spell[k] = -spell[k]!;
      const r = m + ind[k % sectors]! + (trends ? (0.16 * spell[k]!) / TRADING_DAYS : 0) + d(0.26) * normal(rand);
      closes[k]!.push(closes[k]![t - 1]! * (1 + r));
      sum += r;
    }
    index.push(index[t - 1]! * (1 + sum / stocks));
  }
  return { closes, index };
}

export interface SystemOptions {
  cost?: number;
  useFilter?: boolean;
  maxPerSector?: number;
  risk?: number;
  maxPositions?: number;
  entry?: number;
}

/** Runs the system day by day. Signals and stops are read at the close and filled at the next close. */
export function runSystem(market: ReturnType<typeof systemMarket>, o: SystemOptions = {}) {
  const s = { ...SYSTEM, useFilter: true, ...o };
  const { closes, index } = market;
  const open = new Map<number, { shares: number; entry: number; stop: number; first: number; day: number }>();
  let cash = 1;
  const equity: number[] = [];
  const results: number[] = [];
  const lengths: number[] = [];
  let exposure = 0;
  let orders: { k: number; stop: number }[] = [];
  let leaving: number[] = [];
  const from = 252;
  for (let t = from; t < index.length; t++) {
    const price = (k: number) => closes[k]![t]!;
    for (const k of leaving) {
      const p = open.get(k)!;
      cash += p.shares * price(k) * (1 - s.cost);
      const paid = p.shares * p.entry * s.cost + p.shares * price(k) * s.cost;
      results.push((p.shares * (price(k) - p.entry) - paid) / (p.shares * (p.entry - p.first)));
      lengths.push(t - p.day);
      open.delete(k);
    }
    const value = () => cash + [...open].reduce((a, [k, p]) => a + p.shares * price(k), 0);
    for (const { k, stop } of orders) {
      if (open.has(k) || price(k) <= stop) continue;
      const inSector = [...open.keys()].filter((j) => j % s.sectors === k % s.sectors).length;
      if (open.size >= s.maxPositions || inSector >= s.maxPerSector) continue;
      const total = value();
      const shares = Math.min((total * s.risk) / (price(k) - stop), (total * s.maxWeight) / price(k), cash / (price(k) * (1 + s.cost)));
      if (shares * price(k) < total * 0.005) continue;
      cash -= shares * price(k) * (1 + s.cost);
      open.set(k, { shares, entry: price(k), stop, first: stop, day: t });
    }
    const total = value();
    equity.push(total);
    exposure += 1 - cash / total;
    const move = (k: number) => mean(Array.from({ length: s.moveDays }, (_, i) => Math.abs(closes[k]![t - i]! - closes[k]![t - i - 1]!)));
    leaving = [];
    for (const [k, p] of open) {
      if (price(k) < p.stop) leaving.push(k);
      else p.stop = Math.max(p.stop, price(k) - s.stopMoves * move(k));
    }
    const rising = !s.useFilter || index[t]! > average(index, t, s.filter);
    orders = [];
    if (rising) {
      for (let k = 0; k < s.stocks; k++) {
        if (open.has(k)) continue;
        if (price(k) > Math.max(...closes[k]!.slice(t - s.entry, t))) orders.push({ k, stop: price(k) - s.stopMoves * move(k) });
      }
      // The strongest stocks over the past six months come first when there is not enough room.
      orders.sort((a, b) => price(b.k) / closes[b.k]![t - 126]! - price(a.k) / closes[a.k]![t - 126]!);
    }
  }
  const years = (equity.length - 1) / TRADING_DAYS;
  const daily = equity.slice(1).map((e, i) => e / equity[i]! - 1);
  const hold = index.slice(from).map((x) => x / index[from]!);
  const holdDaily = hold.slice(1).map((e, i) => e / hold[i]! - 1);
  const summary = (e: number[], r: number[]) => ({ perYear: (last(e) / e[0]!) ** (1 / years) - 1, vol: stdev(r) * Math.sqrt(TRADING_DAYS), sharpe: (mean(r) / stdev(r)) * Math.sqrt(TRADING_DAYS), drawdown: maxDrawdown(e).depth });
  return { equity, hold, years, stats: tradeStats(results), results, averageDays: mean(lengths), exposure: exposure / equity.length, system: summary(equity, daily), index: summary(hold, holdDaily) };
}

/* ---- Hedging a $250,000 portfolio with Micro E-mini S&P 500 futures ---- */

export const HEDGE = { value: 250_000, beta: 1.15, target: 0.6, index: 6000, perPoint: 5, contracts: 5, sold: 130_000 } as const;

/** Profit or loss for an index move, when the stocks also beat (or lag) their beta by `alpha`. */
export function hedgeOutcome(move: number, alpha = 0, beta: number = HEDGE.beta) {
  const stocks = (value: number) => value * (beta * move + alpha);
  return {
    unhedged: stocks(HEDGE.value),
    sold: stocks(HEDGE.value - HEDGE.sold),
    futures: stocks(HEDGE.value) - HEDGE.contracts * HEDGE.perPoint * HEDGE.index * move,
  };
}

/** Result of a fund that returns −1 × the index each day, when the index alternates down and back up by `daily`. */
export const inverseFundDrift = (daily: number, pairs: number) => ((1 + daily) * (1 - daily / (1 - daily))) ** pairs - 1;

/* ---- Working a large order through the day ---- */

/** Share of a typical day's volume in each half hour from 9:30 to 16:00: hypothetical, busy at both ends. */
export const VOLUME_SHAPE = [0.14, 0.09, 0.075, 0.065, 0.06, 0.055, 0.05, 0.05, 0.055, 0.06, 0.07, 0.09, 0.14] as const;
export const PARENT_ORDER = { shares: 120_000, dayVolume: 2_400_000 } as const;

export function executionSlices() {
  const { shares, dayVolume } = PARENT_ORDER;
  return VOLUME_SHAPE.map((share, i) => {
    const volume = share * dayVolume;
    const twap = shares / VOLUME_SHAPE.length;
    const vwap = share * shares;
    return { start: 570 + 30 * i, volume, twap, vwap, twapShare: twap / volume, vwapShare: vwap / volume };
  });
}

/**
 * Average cost of buying a share of the day's volume over a number of days, as estimated by Almgren,
 * Thum, Hauptmann and Li (2005) from large U.S. orders: half the lasting impact plus the temporary part.
 */
export function impactCost({ size, days, dailyVol, sharesPerVolume }: { size: number; days: number; dailyVol: number; sharesPerVolume: number }) {
  const lasting = 0.314 * dailyVol * size * sharesPerVolume ** 0.25;
  const temporary = 0.142 * dailyVol * (size / days) ** 0.6;
  return { lasting, temporary, cost: lasting / 2 + temporary };
}
