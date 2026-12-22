/** Portfolio arithmetic behind the advanced stock lessons. */
import { describe, expect, it } from 'vitest';
import { betaOf, equalPortfolioVol, factorCorrelation, hedgedVol, hedgeNotional, inverseVolWeights, portfolioVol, riskShares, stockSize } from '../src/lib/portfolio';

const identity = [[1, 0], [0, 1]];

describe('portfolio volatility and risk shares', () => {
  it('two unrelated assets', () => {
    expect(portfolioVol([0.5, 0.5], [0.3, 0.4], identity)).toBeCloseTo(0.25, 10);
    expect(riskShares([0.5, 0.5], [0.3, 0.4], identity)).toEqual([expect.closeTo(0.36, 10), expect.closeTo(0.64, 10)]);
  });
  it('perfect correlation gives the weighted average', () => {
    expect(portfolioVol([0.25, 0.75], [0.2, 0.4], [[1, 1], [1, 1]])).toBeCloseTo(0.35, 10);
  });
  it('the equal-weight formula agrees with the full matrix', () => {
    const n = 6;
    const corr = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0.3)));
    expect(equalPortfolioVol(n, 0.35, 0.3)).toBeCloseTo(portfolioVol(Array(n).fill(1 / n), Array(n).fill(0.35), corr), 10);
    expect(equalPortfolioVol(1e9, 0.35, 0.3)).toBeCloseTo(0.35 * Math.sqrt(0.3), 6);
  });
  it('inverse-volatility weights add up and equalize weight times volatility', () => {
    const w = inverseVolWeights([0.1, 0.2, 0.4]);
    expect(w.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10);
    expect(w[0]! * 0.1).toBeCloseTo(w[2]! * 0.4, 10);
  });
});

describe('beta, factor correlation and hedges', () => {
  it('beta of an exact multiple', () => {
    const m = [0.01, -0.02, 0.005, 0.03];
    expect(betaOf(m.map((x) => 1.5 * x + 0.001), m)).toBeCloseTo(1.5, 10);
  });
  it('correlation from a shared factor', () => {
    expect(factorCorrelation(0.2, 0.2)).toBeCloseTo(0.5, 10);
    expect(factorCorrelation(0, 0.2)).toBe(0);
    expect(factorCorrelation(0.2, 0.2, 2)).toBeCloseTo(0.8, 10);
  });
  it('hedge size and what is left', () => {
    expect(hedgeNotional(100_000, 1.2)).toBeCloseTo(120_000, 6);
    expect(hedgeNotional(100_000, 1.2, 0.5)).toBeCloseTo(70_000, 6);
    expect(hedgedVol(0.2, 1)).toBe(0);
    expect(hedgedVol(0.2, 0)).toBe(0.2);
  });
});

describe('share count from four limits', () => {
  const base = { account: 10_000, riskPct: 0.01, price: 50, stop: 48, maxWeight: 1, averageVolume: 1e9, maxVolumeShare: 1, gap: 0.01, maxGapLoss: 1 };
  it('risk to the stop decides when nothing else binds', () => {
    expect(stockSize(base)).toMatchObject({ shares: 50, binding: 'risk' });
  });
  it('rounds down and names the limit that binds', () => {
    expect(stockSize({ ...base, maxWeight: 0.24 })).toMatchObject({ shares: 48, binding: 'weight' });
    expect(stockSize({ ...base, averageVolume: 1050, maxVolumeShare: 0.01 })).toMatchObject({ shares: 10, binding: 'liquidity' });
    expect(stockSize({ ...base, gap: 0.5, maxGapLoss: 0.02 })).toMatchObject({ shares: 8, binding: 'gap' });
  });
});
