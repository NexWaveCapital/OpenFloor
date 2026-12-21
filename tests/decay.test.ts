import { describe, expect, it } from 'vitest';
import { decayRows, decaySeries } from '../src/lib/decay';

const atm = { type: 'call' as const, spot: 100, strike: 100, days: 60, vol: 0.25, rate: 0.04 };

describe('time decay explorer', () => {
  it('starts with nothing lost and ends at intrinsic value', () => {
    const rows = decayRows(atm);
    expect(rows[0].days).toBe(60);
    expect(rows[0].lostPct).toBeCloseTo(0, 10);
    expect(rows[0].price).toBeCloseTo(4.36, 2);
    const last = rows[rows.length - 1];
    expect(last.days).toBe(0);
    expect(last.price).toBe(0);
    expect(last.lostPct).toBeCloseTo(100, 10);
  });

  it('loses value at every step for an at-the-money option', () => {
    const rows = decayRows(atm);
    for (let i = 1; i < rows.length; i++) expect(rows[i].price).toBeLessThan(rows[i - 1].price);
  });

  it('keeps intrinsic value for an in-the-money option and shows both series', () => {
    const itm = { ...atm, strike: 90 };
    const s = decaySeries(itm);
    expect(s.series).toHaveLength(2);
    const last = decayRows(itm).at(-1)!;
    expect(last.price).toBeCloseTo(10, 10);
    expect(last.extrinsic).toBe(0);
    expect(decaySeries(atm).series).toHaveLength(1);
  });
});
