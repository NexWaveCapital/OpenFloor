/** Line charts for the futures instruments and advanced futures lessons, drawn by `<DataChart>`. */
import type { DataChartSpec } from './data-charts';
import { bondPrice } from '../lib/bonds';
import { rollDemo, rollingVol, SAMPLE_RETURNS, spreadPath, walkForward } from './futures-testing';
import { FUTURES_BOOK_SIZES, slippageTicks } from './orderflow-futures';
import { BOOKS } from './orderflow';

const HYPOTHETICAL = 'Calculated from the formula in the text.';
const SIMULATED = 'Simulated results; not a real account or market.';

const range = (from: number, to: number, step: number) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);
const every = <T>(xs: T[], k: number) => xs.filter((_, i) => i % k === 0 || i === xs.length - 1);
const thousands = (n: number) => `${n < 0 ? '−' : ''}$${Math.abs(Math.round(n / 1000))}k`;

/** Maturities compared in the Treasury lesson, all with a 4% coupon so that each is worth 100 at a 4% yield. */
export const BOND_YEARS = [2, 10, 30] as const;

/** Round-trip cost in ticks: hypothetical fees of $4.50 (ES) and $1.30 (MES), with and without a tick of slippage. */
export const SCALP_COSTS = { esFees: 4.5 / 12.5, esSlip: 4.5 / 12.5 + 1, mesSlip: 1.3 / 1.25 + 1 } as const;

/** Win rate needed to break even when target and stop are both n ticks away and each round trip costs c ticks. */
export const scalpWinRate = (n: number, c: number) => (n + c) / (2 * n);

export const FUTURES_DATA_CHARTS: Record<string, () => DataChartSpec> = {
  'bond-price-yield': () => ({
    series: BOND_YEARS.map((years) => ({
      label: `${years}-year, 4% coupon`,
      points: range(2, 6, 0.25).map((y) => [y, bondPrice(0.04, y / 100, years)] as [number, number]),
    })),
    xLabel: 'Yield (%)',
    yFormat: (n) => n.toFixed(0),
    includeZero: false,
    note: HYPOTHETICAL,
  }),
  'impact-cost': () => ({
    series: (['overnight', 'rth'] as const).map((k) => ({
      label: k === 'rth' ? 'Regular trading hours' : 'Overnight session',
      points: FUTURES_BOOK_SIZES[k].map((q) => [q, slippageTicks(BOOKS[k]!.levels, q)] as [number, number]),
    })),
    xLabel: 'Size of a market buy order (contracts)',
    yFormat: (n) => n.toFixed(1),
    note: 'Average fill above the best offer, in ticks, from the simulated order books in the market depth lesson.',
  }),
  'scalp-win-rate': () => {
    const targets = range(3, 24, 1);
    const line = (c: number) => targets.map((n) => [n, scalpWinRate(n, c) * 100] as [number, number]);
    return {
      series: [
        { label: 'MES, fees plus one tick of slippage', points: line(SCALP_COSTS.mesSlip) },
        { label: 'ES, fees plus one tick of slippage', points: line(SCALP_COSTS.esSlip) },
        { label: 'ES, fees only', points: line(SCALP_COSTS.esFees) },
      ],
      xLabel: 'Target and stop distance (ticks)',
      yFormat: (n) => `${Math.round(n)}%`,
      includeZero: false,
      note: HYPOTHETICAL,
    };
  },
  'spread-legs': () => {
    const s = spreadPath({ seed: 23 });
    const line = (xs: number[]) => xs.map((v, i) => [i, v] as [number, number]);
    return {
      series: [
        { label: 'Long 5 MNQ', points: line(s.long) },
        { label: 'Short 7 MES', points: line(s.short) },
        { label: 'Both together', points: line(s.pair) },
      ],
      xLabel: 'Trading days',
      yFormat: thousands,
      note: SIMULATED,
    };
  },
  'volatility-clusters': () => ({
    series: [
      {
        label: '20-day volatility, yearly rate',
        points: every(
          rollingVol(SAMPLE_RETURNS.returns, 20).flatMap((v, i) => (v == null ? [] : [[i / 252, v * 100] as [number, number]])),
          5,
        ),
      },
    ],
    xLabel: 'Years',
    yFormat: (n) => `${Math.round(n)}%`,
    note: SIMULATED,
  }),
  'roll-adjust': () => {
    const r = rollDemo();
    const line = (xs: number[]) => every(xs.map((v, i) => [i, v] as [number, number]), 3);
    return {
      series: [
        { label: 'Contracts joined as they traded', points: line(r.raw) },
        { label: 'Back-adjusted for each roll', points: line(r.adjusted) },
      ],
      xLabel: 'Trading days',
      yFormat: (n) => `$${Math.round(n)}`,
      includeZero: false,
      note: SIMULATED,
    };
  },
  'walk-forward': () => ({
    series: [{ label: 'Result of the years that were not used for choosing', points: every(walkForward().equity.map((v, i) => [i / 252, v * 100] as [number, number]), 5) }],
    xLabel: 'Years of testing (dashed lines mark each new choice)',
    yFormat: (n) => `$${n.toFixed(0)}`,
    includeZero: false,
    xMarks: range(1, 7, 1),
    note: SIMULATED,
  }),
};
