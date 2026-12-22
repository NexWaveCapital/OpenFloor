import { describe, expect, it } from 'vitest';
import { breakEvenWinRate, correlation, effectiveBets, expectancy, maxDrawdown, portfolioSpread, recoveryNeeded, ruinEvenMoney, simulateMany, streakProbability, tradeStats } from '../src/lib/risk';

describe('expectancy and break-even', () => {
  it('matches hand calculations', () => {
    expect(expectancy(0.45, 1.6)).toBeCloseTo(0.17, 10);
    expect(expectancy(0.4, 2)).toBeCloseTo(0.2, 10);
    expect(breakEvenWinRate(2)).toBeCloseTo(1 / 3, 10);
    expect(expectancy(breakEvenWinRate(1.6), 1.6)).toBeCloseTo(0, 10);
  });
});

describe('drawdowns', () => {
  it('finds the deepest fall and when it was recovered', () => {
    expect(maxDrawdown([100, 120, 90, 110, 121, 100])).toEqual({ depth: 0.25, peak: 1, trough: 2, recovered: 4 });
    expect(maxDrawdown([100, 80, 90]).recovered).toBeNull();
    expect(maxDrawdown([1, 2, 3]).depth).toBe(0);
  });
  it('needs a larger gain than the loss to recover', () => {
    expect(recoveryNeeded(0.2)).toBeCloseTo(0.25, 10);
    expect(recoveryNeeded(0.5)).toBeCloseTo(1, 10);
  });
});

describe('streakProbability', () => {
  it('matches the figures published in the risk per trade lesson', () => {
    expect(streakProbability(0.5, 250, 8)).toBeCloseTo(0.38, 2);
    expect(streakProbability(0.6, 250, 8)).toBeCloseTo(0.83, 2);
    expect(streakProbability(0.6, 500, 10)).toBeCloseTo(0.71, 2);
  });
  it('agrees with direct counting for a short case', () => {
    // Three tosses, a run of two or more losses: LLL, LLW, WLL.
    expect(streakProbability(0.5, 3, 2)).toBeCloseTo(3 / 8, 10);
  });
});

describe('simulateMany', () => {
  const spec = { winRate: 0.45, payoff: 1.6, risk: 0.01, trades: 250 };
  it('is repeatable and close to theory', () => {
    const a = simulateMany(spec, { runs: 2000, seed: 5, points: 50 });
    const b = simulateMany(spec, { runs: 2000, seed: 5, points: 50 });
    expect(a).toEqual(b);
    // Median growth: 250 × (0.45 ln 1.016 + 0.55 ln 0.99).
    expect(a.final.median).toBeCloseTo(Math.exp(250 * (0.45 * Math.log(1.016) + 0.55 * Math.log(0.99))), 1);
    expect(a.bands.median).toHaveLength(51);
    expect(a.bands.trade.at(-1)).toBe(250);
    expect(a.bands.low[50]).toBeCloseTo(a.final.low, 10);
  });
  it('gives deeper drawdowns and more ruin at higher risk', () => {
    const low = simulateMany({ ...spec, risk: 0.01 }, { runs: 500, seed: 2 });
    const high = simulateMany({ ...spec, risk: 0.05 }, { runs: 500, seed: 2 });
    expect(high.drawdown.median).toBeGreaterThan(low.drawdown.median);
    expect(high.ruined).toBeGreaterThan(low.ruined);
  });
});

describe('ruin, correlation and trade statistics', () => {
  it('uses the gambler’s ruin formula', () => {
    expect(ruinEvenMoney(0.5, 100)).toBe(1);
    expect(ruinEvenMoney(0.55, 10)).toBeCloseTo((0.45 / 0.55) ** 10, 12);
  });
  it('treats fully correlated positions as one', () => {
    expect(portfolioSpread(5, 1)).toBeCloseTo(5, 10);
    expect(portfolioSpread(5, 0)).toBeCloseTo(Math.sqrt(5), 10);
    expect(effectiveBets(5, 1)).toBeCloseTo(1, 10);
    expect(correlation([1, 2, 3], [2, 4, 6])).toBeCloseTo(1, 10);
  });
  it('summarises trades in R', () => {
    const s = tradeStats([-1, 2, -1, -1, 3]);
    expect(s).toMatchObject({ trades: 5, wins: 2, winRate: 0.4, avgWin: 2.5, avgLoss: 1, longestLosing: 2, maxDrawdownR: 2, total: 2 });
    expect(s.expectancy).toBeCloseTo(0.4, 10);
    expect(s.profitFactor).toBeCloseTo(5 / 3, 10);
  });
});
