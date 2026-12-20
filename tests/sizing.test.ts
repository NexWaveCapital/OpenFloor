import { describe, expect, it } from 'vitest';
import { positionSize } from '../src/lib/sizing';
import { futuresContracts, tickValue } from '../src/data/futures-contracts';

describe('positionSize', () => {
  it('sizes a stock trade from 1% risk', () => {
    const r = positionSize({ accountSize: 25000, riskPercent: 1, entry: 50, stop: 48 })!;
    expect(r.riskBudget).toBe(250);
    expect(r.units).toBe(125);
    expect(r.actualRisk).toBe(250);
    expect(r.direction).toBe('long');
  });

  it('rounds down so the risk budget is never exceeded', () => {
    const r = positionSize({ accountSize: 10000, riskPercent: 1, entry: 20, stop: 18.7 })!;
    expect(r.units).toBe(76);
    expect(r.actualRisk).toBeLessThanOrEqual(100);
  });

  it('sizes futures with a point value and detects shorts', () => {
    const r = positionSize({ accountSize: 50000, riskPercent: 0.5, entry: 6000, stop: 6010, pointValue: 5 })!;
    expect(r.units).toBe(5);
    expect(r.direction).toBe('short');
  });

  it('returns null for invalid input', () => {
    expect(positionSize({ accountSize: 0, riskPercent: 1, entry: 10, stop: 9 })).toBeNull();
    expect(positionSize({ accountSize: 1000, riskPercent: 1, entry: 10, stop: 10 })).toBeNull();
  });
});

describe('futures contract table', () => {
  const tv = (s: string) => tickValue(futuresContracts.find((c) => c.symbol === s)!);
  it('has the expected tick values', () => {
    expect(tv('ES')).toBe(12.5);
    expect(tv('MES')).toBe(1.25);
    expect(tv('NQ')).toBe(5);
    expect(tv('MNQ')).toBe(0.5);
    expect(tv('CL')).toBe(10);
    expect(tv('GC')).toBe(10);
    expect(tv('ZN')).toBe(15.625);
    expect(tv('6E')).toBe(6.25);
    expect(tv('ZC')).toBe(12.5);
  });
});
