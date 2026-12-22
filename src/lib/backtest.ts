/**
 * A small, deliberately plain backtester for lessons. Rules are checked at the close of each bar and
 * orders fill at the next bar's open, so no rule can use a price it could not have known. Stops and
 * targets are watched inside the bar; if one bar touches both, the stop is assumed to come first,
 * and a bar that opens beyond a stop fills at the open, as a real stop order would.
 */
import { rng, type Bar } from './marketdata';
import { maxDrawdown, mean, stdev } from './risk';

export type Side = 1 | -1;

export interface Order {
  side: Side;
  /** Protective stop price, fixed when the order is placed. */
  stop: number;
  target?: number;
}

export interface Trade {
  side: Side;
  /** Bar whose close gave the signal, and the bar that filled it at the open. */
  signal: number;
  entry: number;
  entryPrice: number;
  /** Stop at entry; later moves do not change the risk used for R. */
  stop: number;
  exit: number;
  exitPrice: number;
  reason: 'stop' | 'target' | 'rule' | 'end';
  /** Result as a multiple of the amount risked, before costs. */
  r: number;
}

export interface Rules {
  /** Called at the close of bar i when flat. */
  enter: (i: number) => Order | null | undefined;
  /** Called at the close of bar i in a trade: true exits at the next open. */
  exit?: (i: number, trade: { side: Side; entry: number; entryPrice: number; stop: number }) => boolean;
  /** Called at the close of bar i in a trade: returns the stop for the next bar. Only ever tightened. */
  trail?: (i: number, trade: { side: Side; entry: number; entryPrice: number; stop: number }) => number | undefined;
  /** Last bar on which a new trade may be signalled. */
  lastEntry?: number;
  /** Stop after this many trades. */
  maxTrades?: number;
}

export function runRules(bars: Bar[], rules: Rules): Trade[] {
  const out: Trade[] = [];
  let i = 0;
  while (i < bars.length - 1) {
    if (rules.maxTrades != null && out.length >= rules.maxTrades) break;
    const order = i <= (rules.lastEntry ?? bars.length) ? rules.enter(i) : null;
    if (!order) {
      i++;
      continue;
    }
    const { side, target } = order;
    const entry = i + 1;
    const entryPrice = bars[entry]!.o;
    // A gap through the stop before entry cancels the trade: the idea is already wrong.
    if ((entryPrice - order.stop) * side <= 0) {
      i++;
      continue;
    }
    let live = order.stop;
    const base = { side, entry, entryPrice, stop: order.stop };
    let done: Pick<Trade, 'exit' | 'exitPrice' | 'reason'> | undefined;
    let leaving = false;
    for (let j = entry; j < bars.length; j++) {
      const b = bars[j]!;
      if (leaving) {
        done = { exit: j, exitPrice: b.o, reason: 'rule' };
        break;
      }
      if (j > entry && (b.o - live) * side <= 0) {
        done = { exit: j, exitPrice: b.o, reason: 'stop' };
        break;
      }
      if (side === 1 ? b.l <= live : b.h >= live) {
        done = { exit: j, exitPrice: live, reason: 'stop' };
        break;
      }
      if (target != null && (side === 1 ? b.h >= target : b.l <= target)) {
        const better = (b.o - target) * side > 0 && j > entry;
        done = { exit: j, exitPrice: better ? b.o : target, reason: 'target' };
        break;
      }
      if (rules.exit?.(j, base)) leaving = true;
      const moved = rules.trail?.(j, base);
      if (moved != null && (moved - live) * side > 0) live = moved;
    }
    done ??= { exit: bars.length - 1, exitPrice: bars[bars.length - 1]!.c, reason: 'end' };
    const r = ((done.exitPrice - entryPrice) * side) / Math.abs(entryPrice - order.stop);
    out.push({ side, signal: i, entry, entryPrice, stop: order.stop, ...done, r });
    i = done.exit;
  }
  return out;
}

/** Highest high (or lowest low) of the n bars before bar i, not counting bar i itself. */
export function priorHigh(bars: Bar[], i: number, n: number): number | null {
  if (i < n) return null;
  return Math.max(...bars.slice(i - n, i).map((b) => b.h));
}

export function priorLow(bars: Bar[], i: number, n: number): number | null {
  if (i < n) return null;
  return Math.min(...bars.slice(i - n, i).map((b) => b.l));
}

/* ------------------------------------------------------------------------------------------------
 * Long synthetic price histories for the testing lessons: closes only, one per trading day.
 * ---------------------------------------------------------------------------------------------- */

export const TRADING_DAYS = 252;

/** Standard normal draw (Box-Muller). */
export function normal(rand: () => number): number {
  let u = 0;
  while (u === 0) u = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
}

export interface MarketSpec {
  seed: number;
  days: number;
  /** Annualised volatility, for example 0.16. */
  vol: number;
  /** Annualised drift of the log price in each regime; one value means no regimes. */
  drifts: number[];
  /** Average length of a regime in days, when there is more than one. */
  regimeDays?: number;
  start?: number;
}

/**
 * A synthetic daily market. With a single drift it is a pure random walk: the past says nothing
 * about the future. With several drifts it switches between them at random, so it has trends.
 */
export function syntheticCloses(spec: MarketSpec): number[] {
  const rand = rng(spec.seed);
  const daily = spec.vol / Math.sqrt(TRADING_DAYS);
  let regime = 0;
  let price = spec.start ?? 100;
  const out = [price];
  for (let i = 1; i < spec.days; i++) {
    if (spec.drifts.length > 1 && rand() < 1 / (spec.regimeDays ?? 120)) {
      regime = (regime + 1 + Math.floor(rand() * (spec.drifts.length - 1))) % spec.drifts.length;
    }
    price *= Math.exp(spec.drifts[regime]! / TRADING_DAYS - daily ** 2 / 2 + daily * normal(rand));
    out.push(price);
  }
  return out;
}

export interface EquityResult {
  equity: number[];
  /** Daily returns after costs. */
  returns: number[];
  /** Number of position changes. */
  changes: number;
  annualReturn: number;
  annualVol: number;
  /** Mean daily return ÷ standard deviation × √252, with a zero cash rate. */
  sharpe: number;
  maxDrawdown: number;
}

/**
 * Holds `position[i]` (1 long, 0 flat, −1 short), decided at the close of day i, over day i + 1.
 * `cost` is charged as a fraction of value for each unit of position changed.
 */
export function holdSignal(closes: number[], position: number[], { cost = 0, from = 0, to = closes.length - 1 } = {}): EquityResult {
  const equity = [1];
  const returns: number[] = [];
  let changes = 0;
  let prev = 0;
  for (let i = from; i < to; i++) {
    const pos = position[i] ?? 0;
    const turn = Math.abs(pos - prev);
    if (turn) changes++;
    const r = pos * (closes[i + 1]! / closes[i]! - 1) - turn * cost;
    returns.push(r);
    equity.push(equity[equity.length - 1]! * (1 + r));
    prev = pos;
  }
  const years = returns.length / TRADING_DAYS;
  const sd = stdev(returns);
  return {
    equity,
    returns,
    changes,
    annualReturn: equity[equity.length - 1]! ** (1 / years) - 1,
    annualVol: sd * Math.sqrt(TRADING_DAYS),
    sharpe: sd > 0 ? (mean(returns) / sd) * Math.sqrt(TRADING_DAYS) : 0,
    maxDrawdown: maxDrawdown(equity).depth,
  };
}

/** Long when the fast moving average is above the slow one, otherwise flat (or short). */
export function crossoverPosition(closes: number[], fast: number, slow: number, short = false): number[] {
  const sums = [0];
  for (const c of closes) sums.push(sums[sums.length - 1]! + c);
  const avg = (i: number, n: number) => (sums[i + 1]! - sums[i + 1 - n]!) / n;
  return closes.map((_, i) => (i < slow - 1 ? 0 : avg(i, fast) > avg(i, slow) ? 1 : short ? -1 : 0));
}
