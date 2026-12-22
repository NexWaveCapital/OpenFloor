import { describe, expect, it } from 'vitest';
import { crossoverPosition, holdSignal, runRules, syntheticCloses } from '../src/lib/backtest';
import type { Bar } from '../src/lib/marketdata';

const bar = (o: number, h: number, l: number, c: number): Bar => ({ o, h, l, c, v: 100 });
const once = (side: 1 | -1, stop: number, target?: number) => ({ maxTrades: 1, enter: (i: number) => (i === 0 ? { side, stop, target } : null) });

describe('runRules', () => {
  it('fills the signal at the next open and measures the result in R', () => {
    const [t] = runRules([bar(10, 11, 9, 10), bar(10.5, 11, 10, 10.8), bar(11, 13, 10.9, 12.8)], once(1, 9.5, 12.5));
    expect(t).toMatchObject({ signal: 0, entry: 1, entryPrice: 10.5, exit: 2, exitPrice: 12.5, reason: 'target' });
    expect(t!.r).toBeCloseTo(2, 10);
  });
  it('fills a gap through the stop at the open, for more than 1R', () => {
    const [t] = runRules([bar(10, 11, 9, 10), bar(10, 10.5, 9.8, 10), bar(8, 8.5, 7.5, 8.2)], once(1, 9));
    expect(t).toMatchObject({ exitPrice: 8, reason: 'stop' });
    expect(t!.r).toBeCloseTo(-2, 10);
  });
  it('assumes the stop comes first when a bar touches both', () => {
    const [t] = runRules([bar(10, 11, 9, 10), bar(10, 13, 8, 12)], once(1, 9, 12));
    expect(t!.reason).toBe('stop');
  });
  it('handles shorts and exits by rule at the following open', () => {
    const [t] = runRules([bar(10, 11, 9, 10), bar(10, 10.2, 9, 9.2), bar(9.1, 9.3, 8.8, 9)], { ...once(-1, 11), exit: (i) => i === 1 });
    expect(t).toMatchObject({ side: -1, exitPrice: 9.1, reason: 'rule' });
    expect(t!.r).toBeCloseTo(0.9, 10);
  });
  it('skips a trade that opens beyond its stop', () => {
    expect(runRules([bar(10, 11, 9, 10), bar(8, 9, 7, 8)], once(1, 9))).toEqual([]);
  });
  it('only ever tightens a trailing stop', () => {
    const [t] = runRules([bar(10, 11, 9, 10), bar(10, 12, 9.9, 12), bar(12, 12, 9.2, 9.5)], { ...once(1, 9), trail: (i) => (i === 1 ? 11 : 5) });
    expect(t).toMatchObject({ exitPrice: 11, reason: 'stop' });
  });
});

describe('long price histories', () => {
  it('never lets a position earn the return of the day it was decided on', () => {
    const closes = [100, 110, 99];
    const r = holdSignal(closes, [0, 1, 0]);
    expect(r.returns).toHaveLength(2);
    expect(r.returns[0]).toBe(0);
    expect(r.returns[1]).toBeCloseTo(-0.1, 10);
  });
  it('charges costs on every change', () => {
    const free = holdSignal([100, 100, 100, 100], [1, 0, 1, 0]);
    const paid = holdSignal([100, 100, 100, 100], [1, 0, 1, 0], { cost: 0.01 });
    expect(free.equity.at(-1)).toBe(1);
    expect(paid.equity.at(-1)).toBeCloseTo(0.99 ** 3, 10);
    expect(paid.changes).toBe(3);
  });
  it('is flat until the slow average exists', () => {
    expect(crossoverPosition([1, 2, 3, 4, 5], 1, 3)).toEqual([0, 0, 1, 1, 1]);
  });
  it('builds repeatable synthetic markets', () => {
    const spec = { seed: 4, days: 300, vol: 0.2, drifts: [0.1, -0.1] };
    expect(syntheticCloses(spec)).toEqual(syntheticCloses(spec));
    expect(syntheticCloses(spec)).toHaveLength(300);
  });
});
