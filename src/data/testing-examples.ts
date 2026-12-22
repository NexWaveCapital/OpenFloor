/**
 * Worked examples for the backtesting and risk lessons. Prices come from the synthetic market in
 * src/lib/backtest.ts, so nothing here is real performance. Figures quoted in lessons are pinned in
 * tests/testing-examples.test.ts.
 */
import { crossoverPosition, holdSignal, syntheticCloses, type EquityResult } from '../lib/backtest';
import { rng } from '../lib/marketdata';
import { simulateAccount, tradeStats, type TradeStats } from '../lib/risk';

/** Cost charged for each change of position in the backtest examples: 0.10% of the position. */
export const COST = 0.001;
const WARMUP = 50;

/** "Market A": ten years of daily closes that switch between rising and falling regimes. */
export const marketA = syntheticCloses({ seed: 12, days: 2521, vol: 0.16, drifts: [0.22, -0.14], regimeDays: 150 });

const slow = crossoverPosition(marketA, 10, 50);
const fast = crossoverPosition(marketA, 3, 15);

export const backtestA = {
  buyHold: holdSignal(marketA, marketA.map(() => 1), { from: WARMUP }),
  slowGross: holdSignal(marketA, slow, { from: WARMUP }),
  slowNet: holdSignal(marketA, slow, { from: WARMUP, cost: COST }),
  fastGross: holdSignal(marketA, fast, { from: WARMUP }),
  fastNet: holdSignal(marketA, fast, { from: WARMUP, cost: COST }),
  /** The same fast rule with a one-day look-ahead error: each day uses that day's own close to decide. */
  fastLookAhead: holdSignal(marketA, [...fast.slice(1), 0], { from: WARMUP }),
} satisfies Record<string, EquityResult>;

/** Percentage result of each completed long trade of a 0/1 position series, after costs. */
export function tradeReturns(closes: number[], position: number[], cost: number, from = WARMUP): number[] {
  const out: number[] = [];
  let entry: number | null = null;
  for (let i = from; i < closes.length; i++) {
    if (position[i] === 1 && entry === null) entry = closes[i]!;
    else if (position[i] === 0 && entry !== null) {
      out.push(((closes[i]! / entry) * (1 - cost) ** 2 - 1) * 100);
      entry = null;
    }
  }
  return out;
}

export const slowTrades: TradeStats = tradeStats(tradeReturns(marketA, slow, COST));

export interface GridResult {
  fast: number;
  slow: number;
  inSample: number;
  outOfSample: number;
}

export const GRID = {
  fast: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50],
  slow: [60, 80, 100, 120, 140, 160, 180, 200],
  /** First day used, the day the data is split, and the last day. */
  from: 200,
  split: 1260,
  to: 2520,
};

/** A market with no pattern at all: a random walk with zero drift. */
export const randomMarket = (seed: number) => syntheticCloses({ seed, days: 2521, vol: 0.16, drifts: [0] });

/** Tries every pair of averages on the first part of a market and scores each one on the second part. */
export function searchGrid(closes: number[]): GridResult[] {
  const out: GridResult[] = [];
  for (const f of GRID.fast) {
    for (const s of GRID.slow) {
      const position = crossoverPosition(closes, f, s, true);
      out.push({
        fast: f,
        slow: s,
        inSample: holdSignal(closes, position, { from: GRID.from, to: GRID.split }).sharpe,
        outOfSample: holdSignal(closes, position, { from: GRID.split, to: GRID.to }).sharpe,
      });
    }
  }
  return out;
}

export const bestInSample = (grid: GridResult[]) => grid.reduce((a, b) => (b.inSample > a.inSample ? b : a));

/** The random market shown in the overfitting lesson. */
export const OVERFIT_SEED = 1011;

/** The example strategy of the risk lessons: wins 45% of the time, 1.6R on average, so +0.17R a trade. */
export const EXAMPLE = { winRate: 0.45, payoff: 1.6 } as const;

/** One account per risk level, all taking exactly the same sequence of wins and losses. */
export function sameTrades(risks: number[], trades = 250, seed = 11): number[][] {
  return risks.map((risk) => simulateAccount({ ...EXAMPLE, risk, trades }, rng(seed)));
}

/** Running average result in R as trades accumulate, for several traders with the same strategy. */
export function runningAverages(seeds: number[], trades = 300): number[][] {
  return seeds.map((seed) => {
    const rand = rng(seed);
    let sum = 0;
    return Array.from({ length: trades }, (_, i) => {
      sum += rand() < EXAMPLE.winRate ? EXAMPLE.payoff : -1;
      return sum / (i + 1);
    });
  });
}

export interface TradingDaySpec {
  /** Most trades allowed in one day. */
  maxTrades: number;
  /** Stop for the day once the day's result is this many R or worse. Infinity for no limit. */
  limit: number;
  /** Win rate once the day is down 3R or more, for a trader whose judgment slips. */
  winRateWhenDown?: number;
}

/** Many trading days of the example strategy, for the daily loss limit lesson. Results are in R. */
export function tradingDays({ maxTrades, limit, winRateWhenDown = EXAMPLE.winRate }: TradingDaySpec, days = 100_000, seed = 5) {
  const rand = rng(seed);
  const eps = 1e-9;
  let total = 0;
  let worst = 0;
  let fiveOrMore = 0;
  let downThree = 0;
  for (let d = 0; d < days; d++) {
    let result = 0;
    let reached = false;
    for (let t = 0; t < maxTrades && result > -limit + eps; t++) {
      const winRate = result <= -3 + eps ? winRateWhenDown : EXAMPLE.winRate;
      result += rand() < winRate ? EXAMPLE.payoff : -1;
      if (result <= -3 + eps) reached = true;
    }
    total += result;
    worst = Math.min(worst, result);
    if (reached) downThree++;
    if (result <= -5 + eps) fiveOrMore++;
  }
  return { average: total / days, worst, downThree: downThree / days, fiveOrMore: fiveOrMore / days };
}
