/** Pins the figures quoted in the backtesting, overfitting and account-risk lessons. */
import { describe, expect, it } from 'vitest';
import { DATA_CHARTS } from '../src/data/data-charts';
import { backtestA, bestInSample, OVERFIT_SEED, randomMarket, runningAverages, sameTrades, searchGrid, slowTrades, tradingDays } from '../src/data/testing-examples';
import { maxDrawdown, portfolioSpread, effectiveBets, simulateMany, streakProbability } from '../src/lib/risk';

const pct = (n: number, d = 1) => Number((n * 100).toFixed(d));

describe('Backtest A', () => {
  it('annual return, Sharpe ratio and drawdown', () => {
    const row = (e: (typeof backtestA)['slowNet']) => [pct(e.annualReturn), Number(e.sharpe.toFixed(2)), pct(e.maxDrawdown, 0), e.changes];
    expect(row(backtestA.buyHold)).toEqual([3.2, 0.27, 46, 1]);
    expect(row(backtestA.slowGross)).toEqual([5.3, 0.5, 35, 56]);
    expect(row(backtestA.slowNet)).toEqual([4.7, 0.45, 37, 56]);
    expect(row(backtestA.fastGross)).toEqual([5.3, 0.49, 33, 213]);
    expect(row(backtestA.fastNet)).toEqual([3, 0.31, 37, 213]);
    expect(row(backtestA.fastLookAhead)).toEqual([19.8, 1.61, 13, 214]);
  });
  it('trade statistics of the slow rule', () => {
    expect(slowTrades).toMatchObject({ trades: 28, wins: 9, longestLosing: 8 });
    expect([slowTrades.avgWin, slowTrades.avgLoss, slowTrades.expectancy, slowTrades.profitFactor, slowTrades.standardError].map((n) => Number(n.toFixed(2)))).toEqual([14.45, 3.26, 2.43, 2.1, 2.87]);
  });
});

describe('overfitting example', () => {
  it('the best of 80 pairs on one random market', () => {
    const grid = searchGrid(randomMarket(OVERFIT_SEED));
    const best = bestInSample(grid);
    expect(grid).toHaveLength(80);
    expect([best.fast, best.slow, Number(best.inSample.toFixed(2)), Number(best.outOfSample.toFixed(2))]).toEqual([50, 140, 1.15, -0.19]);
    expect(grid.filter((g) => g.inSample > 0)).toHaveLength(57);
  });
  it('averages nothing out of sample over 300 random markets', () => {
    const runs = Array.from({ length: 300 }, (_, i) => bestInSample(searchGrid(randomMarket(1001 + i))));
    const avg = (f: (r: (typeof runs)[number]) => number) => runs.reduce((s, x) => s + f(x), 0) / runs.length;
    expect(avg((x) => x.inSample)).toBeCloseTo(0.61, 2);
    expect(avg((x) => x.outOfSample)).toBeCloseTo(0.01, 2);
    expect(runs.filter((x) => x.outOfSample < 0).length / runs.length).toBeCloseTo(0.47, 2);
  });
});

describe('account simulations', () => {
  it('the same 250 trades at three risk levels', () => {
    const runs = sameTrades([0.01, 0.02, 0.05]);
    expect(runs.map((e) => Math.round(e.at(-1)! * 10_000))).toEqual([14404, 19901, 41079]);
    expect(runs.map((e) => pct(maxDrawdown(e).depth, 0))).toEqual([11, 21, 47]);
  });
  it('drawdowns of the example strategy over 5,000 accounts', () => {
    const at = (risk: number) => simulateMany({ winRate: 0.45, payoff: 1.6, risk, trades: 250 }, { runs: 5000, seed: 7 });
    const rows = [0.005, 0.01, 0.02, 0.05, 0.1].map((risk) => at(risk)).map((s) => [pct(s.drawdown.median, 0), pct(s.drawdown.high, 0), pct(s.ruined, 1)]);
    expect(rows).toEqual([[6, 11, 0], [12, 21, 0], [23, 38, 0.5], [49, 73, 45.2], [78, 95, 99.3]]);
  });
  it('running averages settle slowly', () => {
    expect(runningAverages([1, 2, 3, 4]).map((r) => Number(r[19]!.toFixed(2)))).toEqual([0.17, 0.17, 0.04, -0.09]);
    expect(runningAverages([1, 2, 3, 4]).map((r) => Number(r[299]!.toFixed(2)))).toEqual([0.23, 0.2, 0.08, -0.01]);
  });
});

describe('figures in the risk and psychology lessons', () => {
  const many = (winRate: number, payoff: number, risk: number) => simulateMany({ winRate, payoff, risk, trades: 250 }, { runs: 5000, seed: 7 });
  it('a strategy with a slightly smaller edge', () => {
    const rows = [0.01, 0.02, 0.05].map((risk) => many(0.4, 1.6, risk)).map((s) => [pct(s.ruined), pct(s.losing)]);
    expect(rows).toEqual([[0, 33.1], [9.2, 37.7], [84, 47.8]]);
  });
  it('median result and share of losing accounts by risk', () => {
    const rows = [0.005, 0.01, 0.02, 0.05, 0.1].map((risk) => many(0.45, 1.6, risk)).map((s) => [Number(s.final.median.toFixed(2)), pct(s.losing)]);
    expect(rows).toEqual([[1.24, 2.2], [1.52, 2.2], [2.21, 3], [5.31, 5.2], [10.35, 12.9]]);
  });
  it('four strategies with the same expectancy', () => {
    const rows = [[0.75, 0.6], [0.5, 1.4], [0.4, 2], [0.3, 3]].map(([winRate, payoff]) => {
      const s = simulateMany({ winRate: winRate!, payoff: payoff!, risk: 0.01, trades: 250 }, { runs: 5000, seed: 9 });
      return [pct(s.drawdown.median, 0), pct(s.drawdown.high, 0), s.streak.median, s.streak.high];
    });
    expect(rows).toEqual([[5, 8, 4, 5], [10, 17, 7, 11], [13, 23, 9, 14], [17, 29, 13, 20]]);
  });
  it('daily loss limits', () => {
    const row = (spec: Parameters<typeof tradingDays>[0]) => {
      const d = tradingDays(spec);
      return [Number(d.average.toFixed(2)), pct(d.fiveOrMore), Number(d.worst.toFixed(1))];
    };
    expect(row({ maxTrades: 8, limit: Infinity })).toEqual([1.36, 6.5, -8]);
    expect(row({ maxTrades: 8, limit: 3 })).toEqual([1.19, 0, -3.4]);
    expect(row({ maxTrades: 8, limit: Infinity, winRateWhenDown: 0.3 })).toEqual([1.09, 11.6, -8]);
    expect(row({ maxTrades: 8, limit: 3, winRateWhenDown: 0.3 })).toEqual([1.19, 0, -3.4]);
  });
  it('losing streaks within 100 trades', () => {
    const row = (winRate: number) => [4, 6, 8, 10].map((n) => pct(streakProbability(1 - winRate, 100, n)));
    expect(row(0.35).slice(1)).toEqual([95.7, 69, 36.8]);
    expect(row(0.45)).toEqual([99.4, 72.9, 30.7, 10.1]);
    expect(row(0.55)).toEqual([91.5, 36.3, 8.4, 1.7]);
    expect(row(0.65)).toEqual([63, 10.9, 1.4, 0.2]);
    expect([pct(streakProbability(0.5, 100, 7)), pct(streakProbability(0.5, 500, 7))]).toEqual([31.8, 86.4]);
  });
  it('five positions by correlation', () => {
    expect([0, 0.3, 0.5, 0.7, 0.9, 1].map((c) => Number(portfolioSpread(5, c).toFixed(2)))).toEqual([2.24, 3.32, 3.87, 4.36, 4.8, 5]);
    expect(effectiveBets(5, 0.7)).toBeCloseTo(1.32, 2);
    expect(effectiveBets(10, 0.7)).toBeCloseTo(1.37, 2);
  });
});

describe('data charts', () => {
  it.each(Object.keys(DATA_CHARTS))('%s has finite points', (name) => {
    const { series } = DATA_CHARTS[name]!();
    expect(series.length).toBeGreaterThan(0);
    for (const s of series) {
      expect(s.points.length).toBeGreaterThan(5);
      expect(s.points.flat().every(Number.isFinite)).toBe(true);
    }
  });
});
