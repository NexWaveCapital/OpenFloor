import { describe, expect, it } from 'vitest';
import { analyze, describe as describePayoff, payoff, payoffSvg, type Leg } from '../src/lib/options';

const call = (side: 'long' | 'short', strike: number, premium: number, quantity = 1): Leg => ({ kind: 'call', side, strike, premium, quantity });
const put = (side: 'long' | 'short', strike: number, premium: number, quantity = 1): Leg => ({ kind: 'put', side, strike, premium, quantity });

describe('payoff', () => {
  it('long call loses the premium below the strike and gains above it', () => {
    const legs = [call('long', 100, 3)];
    expect(payoff(legs, 90)).toBe(-300);
    expect(payoff(legs, 103)).toBe(0);
    expect(payoff(legs, 110)).toBe(700);
    expect(analyze(legs)).toEqual({ maxProfit: null, maxLoss: -300, breakevens: [103], netPremium: -300 });
  });

  it('long put is capped at strike minus premium', () => {
    const s = analyze([put('long', 50, 2)]);
    expect(s.maxProfit).toBe(4800);
    expect(s.maxLoss).toBe(-200);
    expect(s.breakevens).toEqual([48]);
  });

  it('short call has unlimited loss', () => {
    const s = analyze([call('short', 100, 2.5)]);
    expect(s.maxLoss).toBeNull();
    expect(s.maxProfit).toBe(250);
    expect(s.breakevens).toEqual([102.5]);
  });

  it('bull call spread is bounded on both sides', () => {
    const s = analyze([call('long', 100, 4), call('short', 110, 1.5)]);
    expect(s.maxProfit).toBe(750);
    expect(s.maxLoss).toBe(-250);
    expect(s.breakevens).toEqual([102.5]);
    expect(s.netPremium).toBe(-250);
  });

  it('iron condor has two breakevens and a net credit', () => {
    const legs = [put('long', 90, 0.5), put('short', 95, 1.5), call('short', 105, 1.5), call('long', 110, 0.5)];
    const s = analyze(legs);
    expect(s.netPremium).toBe(200);
    expect(s.maxProfit).toBe(200);
    expect(s.maxLoss).toBe(-300);
    expect(s.breakevens).toEqual([93, 107]);
  });

  it('long straddle has unlimited upside and two breakevens', () => {
    const s = analyze([call('long', 100, 5), put('long', 100, 4)]);
    expect(s.maxProfit).toBeNull();
    expect(s.maxLoss).toBe(-900);
    expect(s.breakevens).toEqual([91, 109]);
  });

  it('covered call combines stock and a short call', () => {
    const legs: Leg[] = [{ kind: 'stock', side: 'long', strike: 50, premium: 0, quantity: 100 }, call('short', 55, 1.2)];
    const s = analyze(legs);
    expect(s.maxProfit).toBe(620);
    expect(s.maxLoss).toBe(-4880);
    expect(s.breakevens).toEqual([48.8]);
  });

  it('draws an SVG containing only numeric content', () => {
    const svg = payoffSvg([call('long', 100, 3)], { id: 't1' });
    expect(svg).toContain('<svg');
    expect(svg).toContain('BE 103');
    expect(svg).not.toContain('NaN');
  });
});

describe('summary text', () => {
  it('describes a long call the way the calculator shows it', () => {
    const d = describePayoff([call('long', 105, 2.5)]);
    expect(d.maxProfit).toBe('Unlimited');
    expect(d.maxLoss).toBe('−$250');
    expect(d.breakevens).toBe('$107.50');
    expect(d.netLabel).toBe('Net debit (paid)');
    expect(d.net).toBe('$250');
    expect(d.scenarios.map((s) => s.label)).toEqual(['$89.25', '$105', '$107.5', '$120.75']);
    expect(d.scenarios.map((s) => s.tone)).toEqual(['loss', 'loss', 'flat', 'gain']);
  });

  it('lists each strike once for a straddle', () => {
    const d = describePayoff([call('long', 100, 4.5), put('long', 100, 4)]);
    expect(d.scenarios.filter((s) => s.label === '$100')).toHaveLength(1);
    expect(d.breakevens).toBe('$91.50 and $108.50');
  });
});

describe('encodeLegs and decodeLegs', () => {
  it('round-trips a position', async () => {
    const { encodeLegs, decodeLegs } = await import('../src/lib/options');
    const legs = [
      { side: 'long' as const, kind: 'call' as const, strike: 100, premium: 2.5, quantity: 1 },
      { side: 'short' as const, kind: 'call' as const, strike: 110, premium: 0.75, quantity: 2 },
    ];
    expect(encodeLegs(legs)).toBe('long-call-100-2.5-1,short-call-110-0.75-2');
    expect(decodeLegs(encodeLegs(legs))).toEqual(legs);
  });

  it('rejects malformed or oversized input', async () => {
    const { decodeLegs } = await import('../src/lib/options');
    expect(decodeLegs('long-call-abc-1-1')).toBeNull();
    expect(decodeLegs('long-call-100-1-0')).toBeNull();
    expect(decodeLegs(Array(7).fill('long-put-90-1-1').join(','))).toBeNull();
    expect(decodeLegs('')).toBeNull();
  });
});
