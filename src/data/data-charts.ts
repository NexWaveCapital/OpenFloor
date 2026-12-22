/**
 * Line charts for the risk and testing lessons, drawn by `<DataChart name="…">`. Each entry returns
 * its series from the shared maths, so a chart always matches the figures in the text.
 */
import type { LineSeries } from '../lib/linechart';
import { breakEvenWinRate, portfolioSpread, recoveryNeeded } from '../lib/risk';
import { crossoverPosition, holdSignal } from '../lib/backtest';
import { ADVANCED_DATA_CHARTS } from './data-charts-advanced';
import { FUTURES_DATA_CHARTS } from './data-charts-futures';
import { backtestA, bestInSample, GRID, OVERFIT_SEED, randomMarket, runningAverages, sameTrades, searchGrid } from './testing-examples';

export interface DataChartSpec {
  series: LineSeries[];
  xLabel: string;
  yFormat: (n: number) => string;
  xFormat?: (n: number) => string;
  includeZero?: boolean;
  xMarks?: number[];
  /** Note printed under the chart. */
  note: string;
}

const pct = (n: number) => `${Math.round(n)}%`;
const dollars = (n: number) => `$${Math.round(n / 1000)}k`;
const HYPOTHETICAL = 'Calculated from the formula in the text.';
const SIMULATED = 'Simulated results; not a real account or market.';

/** Every k-th point plus the last, scaled to an account of `start` dollars, against years or trades. */
const thin = (equity: number[], k: number, start: number, x: (i: number) => number = (i) => i): [number, number][] =>
  equity.flatMap((v, i) => (i % k === 0 || i === equity.length - 1 ? [[x(i), v * start] as [number, number]] : []));

const range = (from: number, to: number, step: number) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);
const years = (i: number) => i / 252;

export const DATA_CHARTS: Record<string, () => DataChartSpec> = {
  'recovery-curve': () => ({
    series: [{ label: 'Gain needed to get back to the peak', points: range(0, 75, 1).map((d) => [d, recoveryNeeded(d / 100) * 100]) }],
    xLabel: 'Drawdown from the peak (%)',
    yFormat: pct,
    note: HYPOTHETICAL,
  }),
  'break-even-win-rate': () => ({
    series: [{ label: 'Win rate needed to break even, before costs', points: range(0.5, 5, 0.1).map((p) => [Number(p.toFixed(1)), breakEvenWinRate(p) * 100]) }],
    xLabel: 'Payoff ratio (average win ÷ average loss)',
    yFormat: pct,
    note: HYPOTHETICAL,
  }),
  'correlation-spread': () => ({
    series: [{ label: 'Swing of five equal positions together (one position = 1)', points: range(0, 1, 0.05).map((r) => [Number(r.toFixed(2)), portfolioSpread(5, r)]) }],
    xLabel: 'Correlation between each pair of positions',
    yFormat: (n) => n.toFixed(1),
    note: HYPOTHETICAL,
  }),
  'same-trades': () => {
    const risks = [0.01, 0.02, 0.05];
    return {
      series: sameTrades(risks).map((e, i) => ({ label: `${risks[i]! * 100}% risked per trade`, points: thin(e, 1, 10_000) })),
      xLabel: 'Trades',
      yFormat: dollars,
      note: SIMULATED,
    };
  },
  'running-average': () => ({
    series: runningAverages([1, 2, 3, 4]).map((r, i) => ({ label: `Trader ${i + 1}`, points: r.map((v, k) => [k + 1, v] as [number, number]).slice(4) })),
    xLabel: 'Trades taken',
    yFormat: (n) => `${n.toFixed(1)}R`,
    note: SIMULATED,
  }),
  'backtest-a': () => ({
    series: [
      { label: '10/50-day crossover, after costs', points: thin(backtestA.slowNet.equity, 5, 10_000, years) },
      { label: 'Buy and hold', points: thin(backtestA.buyHold.equity, 5, 10_000, years) },
    ],
    xLabel: 'Years',
    yFormat: dollars,
    note: SIMULATED,
  }),
  'look-ahead': () => ({
    series: [
      { label: 'With the look-ahead error', points: thin(backtestA.fastLookAhead.equity, 5, 10_000, years) },
      { label: 'Correct, before costs', points: thin(backtestA.fastGross.equity, 5, 10_000, years) },
      { label: 'Correct, after costs', points: thin(backtestA.fastNet.equity, 5, 10_000, years) },
    ],
    xLabel: 'Years',
    yFormat: dollars,
    note: SIMULATED,
  }),
  overfit: () => {
    const closes = randomMarket(OVERFIT_SEED);
    const best = bestInSample(searchGrid(closes));
    const run = holdSignal(closes, crossoverPosition(closes, best.fast, best.slow, true), { from: GRID.from, to: GRID.to });
    return {
      series: [{ label: `Best of 80 pairs on the first part: ${best.fast}/${best.slow}-day averages`, points: thin(run.equity, 5, 10_000, years) }],
      xLabel: 'Years (the dashed line marks where the search stopped)',
      yFormat: dollars,
      includeZero: false,
      xMarks: [years(GRID.split - GRID.from)],
      note: SIMULATED,
    };
  },
  ...FUTURES_DATA_CHARTS,
  ...ADVANCED_DATA_CHARTS,
};
