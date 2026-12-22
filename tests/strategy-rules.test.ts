/** Pins the trade results quoted in the Trading Strategies lessons to the rules that produce them. */
import { describe, expect, it } from 'vitest';
import { ruleTrades, totalR, type RuleId } from '../src/data/strategy-rules';

const r = (rule: RuleId, scenario: string) => ruleTrades(rule, scenario).map((t) => Number(t.r.toFixed(2)));
const total = (rule: RuleId, scenario: string) => totalR(ruleTrades(rule, scenario));

describe('daily rules', () => {
  it('trend following', () => {
    expect(r('trend-20-10', 'trend-cycle')).toEqual([-1, -0.77, 8.63, -1]);
    expect(r('trend-20-10', 'range-then-breakdown')).toEqual([-1, -1, -1, -1]);
    expect(total('trend-20-10', 'trend-cycle')).toBe(5.86);
  });
  it('pullback', () => {
    expect(r('pullback', 'trend-cycle')).toEqual([-1, 1.92, 2.02, -1, 2.16, -1, 2.06, -1]);
    expect(total('pullback', 'trend-cycle')).toBe(4.16);
    expect(r('pullback', 'range-then-breakdown')).toEqual([-1, -1]);
  });
  it('mean reversion', () => {
    expect(r('mean-reversion', 'range-then-breakdown')).toEqual([0.98, 0.97, 1.38, 1.34, -1]);
    expect(total('mean-reversion', 'range-then-breakdown')).toBe(3.67);
    expect(total('mean-reversion', 'trend-cycle')).toBe(-0.46);
    expect(total('mean-reversion-short', 'trend-cycle')).toBe(-5.13);
    expect(ruleTrades('mean-reversion-short', 'trend-cycle')).toHaveLength(9);
  });
  it('breakouts, with and without the volume filter', () => {
    const charts = ['range-breakout', 'failed-breakout', 'stock-failed-breakout', 'round-number', 'squeeze-expansion', 'earnings-gap'];
    expect(charts.flatMap((c) => r('breakout', c))).toEqual([5.13, -1, -0.34, -1, -0.6, -0.67, 0.8, 6.04, 0.84]);
    expect(charts.flatMap((c) => r('breakout-volume', c))).toEqual([5.13, -0.67, 6.04, 0.84]);
  });
  it('range', () => {
    expect(r('range', 'range-hourly')).toEqual([3.29, 3.25, 1.83, -1]);
  });
});

describe('session rules', () => {
  it('opening range breakouts on six sessions', () => {
    const sessions = ['session-5m', 'futures-ib-5m', 'futures-delta-5m', 'gap-and-go-5m', 'gap-fade-5m', 'balanced-5m'];
    expect(sessions.map((s) => r('orb-far', s))).toEqual([[0.39], [-1, 1.58], [0.11], [1.84], [3.13], [-1, -1]]);
    expect(sessions.map((s) => r('orb-mid', s))).toEqual([[-1, 0.97], [-1, 3], [0.21], [3.68], [4.92], [-1, -1]]);
    const all = (rule: RuleId) => sessions.reduce((sum, s) => sum + total(rule, s), 0);
    expect(all('orb-far')).toBeCloseTo(4.05, 5);
    expect(all('orb-mid')).toBeCloseTo(8.78, 5);
  });
  it('VWAP rules', () => {
    expect(r('vwap-reversion', 'balanced-5m')).toEqual([1.41, 1.45, 2.21]);
    expect(r('vwap-reversion', 'gap-and-go-5m')).toEqual([-1, -1, -1, -1, 0.18]);
    expect([total('vwap-reversion', 'balanced-5m'), total('vwap-reversion', 'gap-and-go-5m')]).toEqual([5.07, -3.82]);
    expect(r('vwap-pullback', 'session-5m')).toEqual([1.12]);
    expect(r('vwap-pullback', 'futures-delta-5m')).toEqual([-1]);
  });
});
