/**
 * Account-level risk maths shared by the risk and strategy lessons, their charts and the drawdown
 * simulator. Simulations use the seeded generator in marketdata.ts, so a lesson's figures are the
 * same on every build. Trade results are measured in R: multiples of the amount risked.
 */
import { rng } from './marketdata';

/** Average result per trade in R, given the average win and average loss in R. */
export function expectancy(winRate: number, avgWin: number, avgLoss = 1): number {
  return winRate * avgWin - (1 - winRate) * avgLoss;
}

/** Win rate at which a strategy with this payoff ratio (average win ÷ average loss) breaks even. */
export function breakEvenWinRate(payoff: number): number {
  return 1 / (1 + payoff);
}

/** Gain needed to return to the peak after losing `drawdown` (a fraction) of it. */
export function recoveryNeeded(drawdown: number): number {
  return 1 / (1 - drawdown) - 1;
}

export interface Drawdown {
  /** Largest fall from a peak, as a fraction of that peak. */
  depth: number;
  peak: number;
  trough: number;
  /** First index at or above the old peak after the trough; null if it never recovers. */
  recovered: number | null;
}

export function maxDrawdown(equity: number[]): Drawdown {
  let peakAt = 0;
  let worst: Drawdown = { depth: 0, peak: 0, trough: 0, recovered: 0 };
  for (let i = 0; i < equity.length; i++) {
    if (equity[i]! > equity[peakAt]!) peakAt = i;
    const depth = 1 - equity[i]! / equity[peakAt]!;
    if (depth > worst.depth) worst = { depth, peak: peakAt, trough: i, recovered: null };
  }
  if (worst.depth > 0) {
    const back = equity.findIndex((v, i) => i > worst.trough && v >= equity[worst.peak]!);
    worst.recovered = back === -1 ? null : back;
  }
  return worst;
}

/** Exact chance of at least one run of `streak` or more losses in `trades` independent trades. */
export function streakProbability(lossRate: number, trades: number, streak: number): number {
  // state[k]: probability of being on a run of k losses with no full streak so far.
  let state = Array<number>(streak).fill(0);
  state[0] = 1;
  let hit = 0;
  for (let t = 0; t < trades; t++) {
    const next = Array<number>(streak).fill(0);
    for (let k = 0; k < streak; k++) {
      next[0]! += state[k]! * (1 - lossRate);
      if (k + 1 === streak) hit += state[k]! * lossRate;
      else next[k + 1]! += state[k]! * lossRate;
    }
    state = next;
  }
  return hit;
}

export interface AccountSpec {
  /** Chance that a trade wins, 0 to 1. */
  winRate: number;
  /** Average win in R. Losses are 1R. */
  payoff: number;
  /** Share of current equity risked on each trade, 0 to 1. */
  risk: number;
  trades: number;
}

/** One possible account history (starting value 1), risking a fixed share of current equity. */
export function simulateAccount(spec: AccountSpec, rand: () => number): number[] {
  const out = [1];
  let equity = 1;
  for (let i = 0; i < spec.trades; i++) {
    equity *= 1 + spec.risk * (rand() < spec.winRate ? spec.payoff : -1);
    out.push(equity);
  }
  return out;
}

export function quantile(sorted: ArrayLike<number>, q: number): number {
  if (!sorted.length) return NaN;
  const pos = (sorted.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  return sorted[lo]! + (sorted[hi]! - sorted[lo]!) * (pos - lo);
}

export interface SimulationResult {
  /** Ending value of the account (start = 1): 5th percentile, median and 95th percentile. */
  final: { low: number; median: number; high: number };
  /** Largest drawdown during the run: median and 95th percentile. */
  drawdown: { median: number; high: number };
  /** Share of runs that end below where they started. */
  losing: number;
  /** Share of runs whose drawdown reached the ruin level at any point. */
  ruined: number;
  /** Longest losing streak: median and 95th percentile. */
  streak: { median: number; high: number };
  /** 5th percentile, median and 95th percentile of the account at evenly spaced trades, for charts. */
  bands: { trade: number[]; low: number[]; median: number[]; high: number[] };
}

/**
 * Runs many simulated accounts and summarises them. `ruinAt` is the drawdown treated as ruin;
 * `points` is how many steps to keep for a chart (0 for none, which is faster).
 */
export function simulateMany(spec: AccountSpec, { runs = 2000, seed = 1, ruinAt = 0.5, points = 0 } = {}): SimulationResult {
  const rand = rng(seed);
  const finals: number[] = [];
  const depths: number[] = [];
  const streaks: number[] = [];
  const steps = points > 0 ? [...new Set(Array.from({ length: points + 1 }, (_, k) => Math.round((k * spec.trades) / points)))] : [];
  const kept = steps.map(() => new Float64Array(runs));
  let ruined = 0;
  for (let r = 0; r < runs; r++) {
    let next = 0;
    if (steps[0] === 0) kept[next++]![r] = 1;
    let equity = 1;
    let peak = 1;
    let depth = 0;
    let run = 0;
    let longest = 0;
    for (let i = 0; i < spec.trades; i++) {
      const win = rand() < spec.winRate;
      equity *= 1 + spec.risk * (win ? spec.payoff : -1);
      run = win ? 0 : run + 1;
      if (run > longest) longest = run;
      if (equity > peak) peak = equity;
      const d = 1 - equity / peak;
      if (d > depth) depth = d;
      if (steps[next] === i + 1) kept[next++]![r] = equity;
    }
    finals.push(equity);
    depths.push(depth);
    streaks.push(longest);
    if (depth >= ruinAt - 1e-12) ruined++;
  }
  const sorted = (xs: ArrayLike<number>) => Float64Array.from(xs).sort();
  const f = sorted(finals);
  const d = sorted(depths);
  const s = sorted(streaks);
  const bands = { trade: steps, low: [] as number[], median: [] as number[], high: [] as number[] };
  for (const column of kept) {
    const at = column.sort();
    bands.low.push(quantile(at, 0.05));
    bands.median.push(quantile(at, 0.5));
    bands.high.push(quantile(at, 0.95));
  }
  return {
    final: { low: quantile(f, 0.05), median: quantile(f, 0.5), high: quantile(f, 0.95) },
    drawdown: { median: quantile(d, 0.5), high: quantile(d, 0.95) },
    losing: finals.filter((x) => x < 1).length / runs,
    ruined: ruined / runs,
    streak: { median: quantile(s, 0.5), high: quantile(s, 0.95) },
    bands,
  };
}

/**
 * Gambler's ruin for even-money bets of one fixed unit: the chance that an account of `units`
 * units is ever wiped out, with no upper target. Certain when the win rate is 50% or less.
 */
export function ruinEvenMoney(winRate: number, units: number): number {
  if (winRate <= 0.5) return 1;
  return ((1 - winRate) / winRate) ** units;
}

/** Standard deviation of n equal positions with the same pairwise correlation, in units of one position. */
export function portfolioSpread(n: number, correlation: number): number {
  return Math.sqrt(n + n * (n - 1) * correlation);
}

/** Number of independent positions that would carry the same diversification as n correlated ones. */
export function effectiveBets(n: number, correlation: number): number {
  return n / (1 + (n - 1) * correlation);
}

export function mean(xs: number[]): number {
  return xs.reduce((s, x) => s + x, 0) / xs.length;
}

/** Sample standard deviation (n − 1). */
export function stdev(xs: number[]): number {
  const m = mean(xs);
  return Math.sqrt(xs.reduce((s, x) => s + (x - m) ** 2, 0) / (xs.length - 1));
}

export function correlation(a: number[], b: number[]): number {
  const ma = mean(a);
  const mb = mean(b);
  let ab = 0;
  let aa = 0;
  let bb = 0;
  for (let i = 0; i < a.length; i++) {
    ab += (a[i]! - ma) * (b[i]! - mb);
    aa += (a[i]! - ma) ** 2;
    bb += (b[i]! - mb) ** 2;
  }
  return ab / Math.sqrt(aa * bb);
}

export interface TradeStats {
  trades: number;
  wins: number;
  winRate: number;
  avgWin: number;
  avgLoss: number;
  /** Average win ÷ average loss. */
  payoff: number;
  expectancy: number;
  /** Gross wins ÷ gross losses. */
  profitFactor: number;
  total: number;
  stdev: number;
  /** Standard error of the expectancy: stdev ÷ √trades. */
  standardError: number;
  /** Largest fall of cumulative R from its peak. */
  maxDrawdownR: number;
  longestLosing: number;
}

/** Summary of a list of trade results in R (or in dollars). Zero counts as neither win nor loss. */
export function tradeStats(results: number[]): TradeStats {
  const wins = results.filter((r) => r > 0);
  const losses = results.filter((r) => r < 0);
  const gross = wins.reduce((s, r) => s + r, 0);
  const lost = -losses.reduce((s, r) => s + r, 0);
  let cum = 0;
  let peak = 0;
  let dd = 0;
  let run = 0;
  let longest = 0;
  for (const r of results) {
    cum += r;
    peak = Math.max(peak, cum);
    dd = Math.max(dd, peak - cum);
    run = r < 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  const sd = stdev(results);
  return {
    trades: results.length,
    wins: wins.length,
    winRate: wins.length / results.length,
    avgWin: wins.length ? gross / wins.length : 0,
    avgLoss: losses.length ? lost / losses.length : 0,
    payoff: wins.length && losses.length ? gross / wins.length / (lost / losses.length) : NaN,
    expectancy: mean(results),
    profitFactor: lost ? gross / lost : Infinity,
    total: cum,
    stdev: sd,
    standardError: sd / Math.sqrt(results.length),
    maxDrawdownR: dd,
    longestLosing: longest,
  };
}
