/**
 * Worked examples for the quantitative futures lessons: fat tails and changing volatility, a
 * two-leg spread, rolling a long position through a year of contango, a walk-forward test and a
 * list of trades to resample. All prices are synthetic and seeded. Figures quoted in lessons are
 * pinned in tests/futures-advanced.test.ts.
 */
import { crossoverPosition, holdSignal, normal, syntheticCloses, TRADING_DAYS, type EquityResult } from '../lib/backtest';
import { rng } from '../lib/marketdata';
import { mean, stdev } from '../lib/risk';
import { notional } from './futures-contracts';

/* ---- Returns that behave like a market's: calm and rough patches, and more extreme days than a bell curve ---- */

export interface ReturnSeries {
  returns: number[];
  /** The volatility (daily standard deviation) that was in force on each day. */
  sigma: number[];
}

/** Daily returns whose volatility reacts to the size of recent moves and fades slowly (GARCH 1,1). */
export function clusteredReturns({ seed = 5, days = 2520, vol = 0.16, react = 0.09, persist = 0.89 } = {}): ReturnSeries {
  const rand = rng(seed);
  const base = vol ** 2 / TRADING_DAYS;
  let variance = base;
  const returns: number[] = [];
  const sigma: number[] = [];
  for (let i = 0; i < days; i++) {
    sigma.push(Math.sqrt(variance));
    const r = Math.sqrt(variance) * normal(rand);
    returns.push(r);
    variance = base * (1 - react - persist) + react * r * r + persist * variance;
  }
  return { returns, sigma };
}

export const SAMPLE_RETURNS = clusteredReturns();

/** Correlation between a series and itself `lag` steps later. */
export function autocorrelation(xs: number[], lag: number): number {
  const m = mean(xs);
  let top = 0;
  let bottom = 0;
  xs.forEach((x, i) => {
    bottom += (x - m) ** 2;
    if (i >= lag) top += (x - m) * (xs[i - lag]! - m);
  });
  return top / bottom;
}

/** Number of days whose move was more than k standard deviations from the average. */
export function extremeDays(xs: number[], k: number): number {
  const m = mean(xs);
  const sd = stdev(xs);
  return xs.filter((x) => Math.abs(x - m) > k * sd).length;
}

/** Annualised volatility of the last n returns up to and including day i. */
export function rollingVol(returns: number[], n: number): (number | null)[] {
  return returns.map((_, i) => (i < n - 1 ? null : stdev(returns.slice(i - n + 1, i + 1)) * Math.sqrt(TRADING_DAYS)));
}

/* ---- Spread between two related index futures ---- */

export const SPREAD = {
  /** Long 5 MNQ at 21,000 and short 7 MES at 6,000: $210,000 on each side. */
  long: { symbol: 'MNQ', contracts: 5, price: 21_000, vol: 0.22 },
  short: { symbol: 'MES', contracts: 7, price: 6000, vol: 0.16 },
} as const;

/** Typical one-day dollar move of one side of the spread. */
export const legRisk = (leg: { symbol: string; contracts: number; price: number; vol: number }) => (leg.contracts * notional(leg.symbol, leg.price) * leg.vol) / Math.sqrt(TRADING_DAYS);

/** Typical one-day dollar move of the pair, long one side and short the other. */
export function spreadRisk(correlation: number): number {
  const a = legRisk(SPREAD.long);
  const b = legRisk(SPREAD.short);
  return Math.sqrt(a * a + b * b - 2 * correlation * a * b);
}

/** Running dollar result of each leg and of the pair over `days`, with correlated daily moves. */
export function spreadPath({ seed = 21, days = 60, correlation = 0.92 } = {}): { long: number[]; short: number[]; pair: number[] } {
  const rand = rng(seed);
  const a = legRisk(SPREAD.long);
  const b = legRisk(SPREAD.short);
  const out = { long: [0], short: [0], pair: [0] };
  for (let i = 1; i <= days; i++) {
    const z1 = normal(rand);
    const z2 = correlation * z1 + Math.sqrt(1 - correlation ** 2) * normal(rand);
    out.long.push(out.long[i - 1]! + a * z1);
    out.short.push(out.short[i - 1]! - b * z2);
    out.pair.push(out.long[i]! + out.short[i]!);
  }
  return out;
}

/* ---- Rolling a long crude oil position through a year of contango ---- */

export const ROLL = { days: 252, daysPerContract: 21, step: 0.55, start: 70 } as const;

/**
 * A year of daily prices for the front contract. Each contract starts $0.55 above spot and loses
 * that premium by expiration, when the position moves to the next one. `raw` joins the contracts as
 * they traded. `adjusted` lowers nothing on the last day and shifts earlier prices by the gaps, so
 * its changes are what a holder earned.
 */
export function rollDemo(seed = 38): { raw: number[]; adjusted: number[]; rolls: number[] } {
  const { spot, price } = crudeYear(seed);
  const front = (t: number) => Math.min(Math.floor(t / ROLL.daysPerContract), CONTRACTS - 1);
  const raw = spot.map((_, t) => price(front(t), t));
  const rolls = spot.flatMap((_, t) => (t > 0 && front(t) !== front(t - 1) ? [t] : []));
  const adjusted = [...raw];
  for (const t of rolls) {
    const gap = price(front(t), t) - price(front(t - 1), t);
    for (let i = 0; i < t; i++) adjusted[i] = adjusted[i]! + gap;
  }
  return { raw, adjusted, rolls };
}

const CONTRACTS = ROLL.days / ROLL.daysPerContract;

function crudeYear(seed = 38) {
  const spot = syntheticCloses({ seed, days: ROLL.days + 1, vol: 0.3, drifts: [0], start: ROLL.start });
  const price = (contract: number, t: number) => spot[t]! + (ROLL.step * ((contract + 1) * ROLL.daysPerContract - t)) / ROLL.daysPerContract;
  return { spot, price };
}

/** The same year contract by contract: each one's prices over its last `days` days, up to expiration. */
export function rollContracts({ seed = 38, days = 42 } = {}) {
  const { price } = crudeYear(seed);
  return Array.from({ length: CONTRACTS }, (_, contract) => {
    const last = (contract + 1) * ROLL.daysPerContract;
    const first = Math.max(0, last - days);
    return { contract, last, prices: Array.from({ length: last - first + 1 }, (_, k) => ({ day: first + k, price: price(contract, first + k) })) };
  });
}

/* ---- Walk-forward test of a moving-average rule ---- */

export const WALK = { fast: [5, 10, 20, 30, 40], slow: [60, 90, 120, 150, 200], train: 756, test: 252, warmup: 200, cost: 0.0001 } as const;

export interface WalkWindow {
  fast: number;
  slow: number;
  /** Sharpe ratio on the three years used to choose the pair, and on the following year. */
  inSample: number;
  outOfSample: number;
}

/** A synthetic market with rising and falling spells, so a trend rule has something real to find. */
export const walkMarket = syntheticCloses({ seed: 77, days: WALK.warmup + WALK.train + 8 * WALK.test + 1, vol: 0.16, drifts: [0.2, -0.16], regimeDays: 130 });

/** Chooses the best pair on three years, trades it for the next year, then moves forward a year and repeats. */
export function walkForward(closes: number[] = walkMarket): { windows: WalkWindow[]; combined: EquityResult; equity: number[] } {
  const windows: WalkWindow[] = [];
  const traded = new Array<number>(closes.length).fill(0);
  const first = WALK.warmup + WALK.train;
  for (let start = first; start + WALK.test < closes.length; start += WALK.test) {
    let best: WalkWindow & { position: number[] } = { fast: 0, slow: 0, inSample: -Infinity, outOfSample: 0, position: [] };
    for (const fast of WALK.fast) {
      for (const slow of WALK.slow) {
        const position = crossoverPosition(closes, fast, slow, true);
        const inSample = holdSignal(closes, position, { from: start - WALK.train, to: start, cost: WALK.cost }).sharpe;
        if (inSample > best.inSample) best = { fast, slow, inSample, outOfSample: 0, position };
      }
    }
    const outOfSample = holdSignal(closes, best.position, { from: start, to: start + WALK.test, cost: WALK.cost }).sharpe;
    for (let i = start; i < start + WALK.test; i++) traded[i] = best.position[i]!;
    windows.push({ fast: best.fast, slow: best.slow, inSample: best.inSample, outOfSample });
  }
  const combined = holdSignal(closes, traded, { from: first, to: first + windows.length * WALK.test, cost: WALK.cost });
  return { windows, combined, equity: combined.equity };
}

/* ---- A list of trades to resample ---- */

/** Results in R of a strategy that wins 42% of the time, with winners of 1R to 2.8R and losers a little over 1R. */
export function sampleTrades(n: number, seed = 9): number[] {
  const rand = rng(seed);
  return Array.from({ length: n }, () => (rand() < 0.42 ? 1 + rand() * 1.8 : -(1 + rand() * 0.12)));
}
