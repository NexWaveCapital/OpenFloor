import { describe, expect, it } from 'vitest';
import { blackScholes, expectedMove, impliedVolatility, normCdf, probabilityAbove } from '../src/lib/pricing';

// Reference values computed independently with the closed-form formulas (math.erf in Python).

describe('normCdf', () => {
  it('matches the standard normal distribution', () => {
    expect(normCdf(0)).toBeCloseTo(0.5, 12);
    expect(normCdf(1)).toBeCloseTo(0.841344746068543, 12);
    expect(normCdf(-1.96)).toBeCloseTo(0.024997895148220, 12);
    expect(normCdf(2)).toBeCloseTo(0.977249868051821, 12);
    expect(normCdf(-0.5)).toBeCloseTo(0.308537538725987, 12);
    expect(normCdf(9)).toBeCloseTo(1, 12);
  });
});

describe('blackScholes', () => {
  const base = { spot: 100, strike: 100, years: 1, vol: 0.2, rate: 0.05 };

  it('prices an at-the-money call and its Greeks', () => {
    const c = blackScholes({ ...base, type: 'call' });
    expect(c.price).toBeCloseTo(10.450584, 5);
    expect(c.delta).toBeCloseTo(0.636831, 5);
    expect(c.gamma).toBeCloseTo(0.018762, 5);
    expect(c.vega).toBeCloseTo(0.375240, 5);
    expect(c.theta).toBeCloseTo(-0.017573, 5);
    expect(c.rho).toBeCloseTo(0.532325, 5);
    expect(c.probabilityItm).toBeCloseTo(0.559618, 5);
    expect(c.intrinsic).toBe(0);
    expect(c.extrinsic).toBeCloseTo(c.price, 10);
  });

  it('prices the matching put', () => {
    const p = blackScholes({ ...base, type: 'put' });
    expect(p.price).toBeCloseTo(5.573526, 5);
    expect(p.delta).toBeCloseTo(-0.363169, 5);
    expect(p.theta).toBeCloseTo(-0.004542, 5);
    expect(p.rho).toBeCloseTo(-0.418905, 5);
  });

  it('satisfies put-call parity', () => {
    const c = blackScholes({ ...base, type: 'call' }).price;
    const p = blackScholes({ ...base, type: 'put' }).price;
    expect(c - p).toBeCloseTo(100 - 100 * Math.exp(-0.05), 8);
  });

  it('matches a textbook in-the-money example', () => {
    const input = { spot: 42, strike: 40, years: 0.5, vol: 0.2, rate: 0.1 };
    expect(blackScholes({ ...input, type: 'call' }).price).toBeCloseTo(4.759422, 5);
    expect(blackScholes({ ...input, type: 'put' }).price).toBeCloseTo(0.808599, 5);
  });

  it('handles a dividend yield', () => {
    const input = { spot: 100, strike: 95, years: 0.25, vol: 0.3, rate: 0.04, dividendYield: 0.02 };
    const c = blackScholes({ ...input, type: 'call' });
    const p = blackScholes({ ...input, type: 'put' });
    expect(c.price).toBeCloseTo(8.911002, 5);
    expect(p.price).toBeCloseTo(3.464488, 5);
    expect(c.delta).toBeCloseTo(0.670388, 5);
    expect(p.theta).toBeCloseTo(-0.027322, 5);
  });

  it('is worth intrinsic value at expiration', () => {
    const c = blackScholes({ type: 'call', spot: 105, strike: 100, years: 0, vol: 0.3 });
    expect(c.price).toBe(5);
    expect(c.delta).toBe(1);
    expect(c.extrinsic).toBe(0);
    expect(blackScholes({ type: 'put', spot: 105, strike: 100, years: 0, vol: 0.3 }).price).toBe(0);
  });

  it('rejects impossible inputs', () => {
    expect(() => blackScholes({ type: 'call', spot: 0, strike: 100, years: 1, vol: 0.2 })).toThrow();
  });
});

describe('impliedVolatility', () => {
  it('recovers the volatility used to price an option', () => {
    const input = { type: 'call' as const, spot: 100, strike: 110, years: 0.5, rate: 0.03 };
    const price = blackScholes({ ...input, vol: 0.35 }).price;
    expect(impliedVolatility(price, input)).toBeCloseTo(0.35, 5);
  });

  it('returns null for a price below intrinsic value', () => {
    expect(impliedVolatility(4, { type: 'call', spot: 110, strike: 100, years: 0.5 })).toBeNull();
  });
});

describe('expected move and probability', () => {
  it('scales volatility by the square root of time', () => {
    expect(expectedMove(100, 0.2, 365)).toBeCloseTo(20, 10);
    expect(expectedMove(400, 0.25, 30)).toBeCloseTo(400 * 0.25 * Math.sqrt(30 / 365), 10);
  });

  it('gives the risk-neutral probability of finishing above a level', () => {
    expect(probabilityAbove(100, 100, 1, 0.2, 0.05)).toBeCloseTo(0.559618, 5);
    expect(probabilityAbove(100, 120, 0, 0.2)).toBe(0);
  });
});

describe('positionGreeks', () => {
  it('nets the Greeks of a spread and counts stock as delta only', async () => {
    const { positionGreeks } = await import('../src/lib/pricing');
    const call = (strike: number) => blackScholes({ type: 'call', spot: 100, strike, years: 30 / 365, vol: 0.25, rate: 0.04 });
    const g = positionGreeks(
      [
        { kind: 'call', side: 'long', strike: 100, quantity: 1 },
        { kind: 'call', side: 'short', strike: 110, quantity: 1 },
        { kind: 'stock', side: 'short', strike: 100, quantity: 20 },
      ],
      { spot: 100, days: 30, vol: 0.25, rate: 0.04 },
    );
    expect(g.delta).toBeCloseTo(100 * (call(100).delta - call(110).delta) - 20, 8);
    expect(g.theta).toBeCloseTo(100 * (call(100).theta - call(110).theta), 8);
    expect(g.value).toBeCloseTo(100 * (call(100).price - call(110).price), 8);
  });
});
