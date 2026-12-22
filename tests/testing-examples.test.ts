/** Pins the figures quoted in the backtesting, overfitting and account-risk lessons. */
import { describe, expect, it } from 'vitest';
import { DATA_CHARTS } from '../src/data/data-charts';
import { backtestA, bestInSample, OVERFIT_SEED, randomMarket, runningAverages, sameTrades, searchGrid, slowTrades } from '../src/data/testing-examples';
import { maxDrawdown, simulateMany } from '../src/lib/risk';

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
