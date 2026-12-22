/** Figures quoted in the futures instruments lessons, recalculated from the shared data and maths. */
import { describe, expect, it } from 'vitest';
import { BOND_YEARS } from '../src/data/data-charts-futures';
import { CURVES } from '../src/data/forward-curves';
import { contract, formatTick, futuresContracts, notional, tickValue } from '../src/data/futures-contracts';
import { bondPrice, dv01, fromThirtySeconds, thirtySeconds } from '../src/lib/bonds';
import { curveShape, fairValue } from '../src/lib/futures';

const tv = (s: string) => tickValue(contract(s));

describe('contract reference data', () => {
  it('has unique symbols and positive terms', () => {
    expect(new Set(futuresContracts.map((c) => c.symbol)).size).toBe(futuresContracts.length);
    for (const c of futuresContracts) {
      expect(c.pointValue, c.symbol).toBeGreaterThan(0);
      expect(c.tickSize, c.symbol).toBeGreaterThan(0);
      expect(c.size, c.symbol).not.toBe('');
      expect(c.micro && c.nano, c.symbol).toBeFalsy();
    }
  });

  it('matches the published tick values', () => {
    const expected: Record<string, number> = {
      ES: 12.5, MES: 1.25, NES: 0.25, NQ: 5, MNQ: 0.5, NNQ: 0.1, YM: 5, MYM: 0.5, NDOW: 0.1, RTY: 5, M2K: 0.5, N2K: 0.1,
      CL: 10, MCL: 1, NG: 10, RB: 4.2, HO: 4.2, GC: 10, MGC: 1, '1OZ': 0.25, SI: 25, SIL: 5, SIC: 1, HG: 12.5, MHG: 1.25,
      ZT: 7.8125, ZF: 7.8125, ZN: 15.625, TN: 15.625, ZB: 31.25, UB: 31.25,
      '6E': 6.25, M6E: 1.25, '6J': 6.25, '6B': 6.25, '6A': 5, '6C': 5,
      ZC: 12.5, MZC: 2.5, ZS: 12.5, ZW: 12.5, ZM: 10, ZL: 6, BTC: 25, MBT: 0.5, ETH: 25, MET: 0.05,
    };
    expect(Object.keys(expected).sort()).toEqual(futuresContracts.map((c) => c.symbol).sort());
    for (const [symbol, value] of Object.entries(expected)) expect(tv(symbol), symbol).toBeCloseTo(value, 6);
  });

  it('scales micros and nanos from the E-mini', () => {
    for (const [mini, micro, nano] of [['ES', 'MES', 'NES'], ['NQ', 'MNQ', 'NNQ'], ['YM', 'MYM', 'NDOW'], ['RTY', 'M2K', 'N2K']] as const) {
      expect(contract(mini).pointValue / contract(micro).pointValue).toBeCloseTo(10);
      expect(contract(micro).pointValue / contract(nano).pointValue).toBeCloseTo(10);
    }
  });

  it('prints small ticks without rounding them away', () => {
    expect(formatTick(contract('6J'))).toBe('0.0000005');
    expect(formatTick(contract('6E'))).toBe('0.00005');
    expect(formatTick(contract('ES'))).toBe('0.25');
  });

  it('rejects an unknown symbol', () => {
    expect(() => contract('XX')).toThrow();
  });
});

describe('Treasury futures lesson', () => {
  it('reads quotes in 32nds', () => {
    expect(fromThirtySeconds('110-16')).toBe(110.5);
    expect(fromThirtySeconds('110-165')).toBe(110.515625);
    expect(thirtySeconds(110.515625)).toBe('110-165');
    expect(() => fromThirtySeconds('110-32')).toThrow();
    const ticks = (fromThirtySeconds('110-245') - fromThirtySeconds('110-16')) / contract('ZN').tickSize;
    expect(ticks).toBe(17);
    expect(ticks * tv('ZN')).toBe(265.625);
  });

  it('prices the three bonds in the chart', () => {
    const at = (y: number) => BOND_YEARS.map((n) => bondPrice(0.04, y, n).toFixed(2));
    expect(at(0.03)).toEqual(['101.93', '108.58', '119.69']);
    expect(at(0.04)).toEqual(['100.00', '100.00', '100.00']);
    expect(at(0.05)).toEqual(['98.12', '92.21', '84.55']);
  });

  it('gives the DV01 table and the conversion factor', () => {
    const rows: [number, number, number][] = [[2, 200_000, 38], [4.5, 100_000, 41], [7, 100_000, 61], [9.5, 100_000, 78], [17, 100_000, 122], [27, 100_000, 164]];
    for (const [years, face, expected] of rows) expect(Math.round(dv01(0.04, 0.04, years, face))).toBe(expected);
    const factor = Number((bondPrice(0.04, 0.06, 7) / 100).toFixed(4));
    expect(factor).toBe(0.887);
    expect(110.5 * 1000 * factor).toBeCloseTo(98013.5);
  });
});

describe('other instruments lessons', () => {
  it('turns yearly volatility into a typical day', () => {
    const day = (symbol: string, price: number, vol: number) => Math.round((notional(symbol, price) * vol) / Math.sqrt(252));
    expect(day('ES', 6000, 0.16)).toBe(3024);
    expect(day('NQ', 21000, 0.22)).toBe(5821);
    expect(day('MES', 6000, 0.16)).toBe(302);
    expect(day('MBT', 100_000, 0.5)).toBe(315);
    expect(day('BTC', 100_000, 0.5)).toBe(15749);
    expect(day('CL', 70, 0.35)).toBe(1543);
  });

  it('checks the yen, euro, crack and gold examples', () => {
    expect((0.0066665 - 0.006579) * contract('6J').pointValue).toBeCloseTo(1093.75);
    const forward = (1.1 * (1 + 0.04 / 4)) / (1 + 0.02 / 4);
    expect(forward).toBeCloseTo(1.1055, 4);
    expect((forward - 1.1) * 125_000).toBeCloseTo(684, 0);
    expect(250_000 * 1.15 - (1.15 - 1.1055) * 250_000).toBeCloseTo(276_375);
    expect((2 * 42 * 2.1 + 42 * 2.3 - 3 * 70) / 3).toBeCloseTo(21);
    expect(fairValue(4000, 0.04, 0, 60, 360)).toBeCloseTo(4026.67, 2);
  });

  it('draws the seasonal curves the text describes', () => {
    const gas = CURVES['gas-seasonal']!;
    const corn = CURVES['corn-old-new']!;
    const at = (c: typeof gas, m: string) => c.prices[c.months.indexOf(m)]!;
    expect([at(gas, 'Jan'), at(gas, 'Apr')]).toEqual([4.3, 3]);
    expect(Math.round((at(gas, 'Jan') / at(gas, 'Apr') - 1) * 100)).toBe(43);
    expect([at(corn, 'Jul'), at(corn, 'Dec')]).toEqual([471, 440]);
    expect(curveShape(gas.prices)).toBe('mixed');
    expect(curveShape(corn.prices)).toBe('mixed');
  });
});
