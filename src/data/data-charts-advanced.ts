/** Line charts for the advanced stock and options lessons, drawn by `<DataChart>`. */
import type { DataChartSpec } from './data-charts';
import type { LineSeries } from '../lib/linechart';
import { equalPortfolioVol, factorCorrelation } from '../lib/portfolio';
import { BREADTH, breadthMarket, buyLosers, companies, executionSlices, holdAll, relativeStrength, rotate, runSystem, sectorReturns, SURVIVAL, systemMarket, valueByGrowthYears } from './stocks-advanced';
import { CONDOR, EARNINGS_TRADES, expectation, gammaExposure, GEX, hedgedMany, holdMonths, nextMorning, PROTECT, protectedOutcome, putMarket, sellPuts, skewVol, STRANGLE, stress, TERM, TERM_DAYS } from './options-advanced';

const HYPOTHETICAL = 'Calculated from the figures in the text.';
const SIMULATED = 'Simulated results; not a real account or market.';

const range = (from: number, to: number, step: number) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => Math.round((from + i * step) * 1e6) / 1e6);
const whole = (n: number) => `${n < 0 ? '−' : ''}${Math.abs(Math.round(n))}`;
const dollars = (n: number) => `${n < 0 ? '−' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;
const thousands = (n: number) => `${n < 0 ? '−' : ''}$${Math.abs(Math.round(n / 100) / 10)}k`;

/** Every k-th value plus the last, against a rescaled position. */
const line = (label: string, ys: number[], k = 1, x: (i: number) => number = (i) => i, y: (v: number) => number = (v) => v): LineSeries => ({
  label,
  points: ys.flatMap((v, i) => (i % k === 0 || i === ys.length - 1 ? [[x(i), y(v)] as [number, number]] : [])),
});

const rotation = (persistence: number): DataChartSpec => {
  const r = rotate(sectorReturns(persistence));
  return {
    series: [line('Two strongest sectors, chosen monthly', r.equity, 3, (i) => i / 12, (v) => v * 10_000), line('Equal mix of all eight', r.mix, 3, (i) => i / 12, (v) => v * 10_000)],
    xLabel: 'Years',
    yFormat: thousands,
    includeZero: false,
    note: SIMULATED,
  };
};

export const ADVANCED_DATA_CHARTS: Record<string, () => DataChartSpec> = {
  'breadth-index': () => {
    const b = breadthMarket();
    return { series: [line('Index weighted by company size', b.weighted, 2), line('Same 100 stocks, equal weights', b.equal, 2)], xLabel: 'Day', yFormat: whole, includeZero: false, xMarks: [BREADTH.turn], note: 'Simulated prices; not a real market. The marked day is when the other 95 stocks turn down.' };
  },
  'breadth-ad-line': () => ({ series: [line('Advance-decline line', breadthMarket().adLine, 2)], xLabel: 'Day', yFormat: whole, xMarks: [BREADTH.turn], note: 'Running total of advancing minus declining stocks in the same simulated market.' }),
  'breadth-above-average': () => ({ series: [line('Stocks above their 50-day average', breadthMarket().above50, 2)], xLabel: 'Day', yFormat: (n) => `${Math.round(n)}%`, xMarks: [BREADTH.turn], note: 'Share of the 100 simulated stocks.' }),
  'rotation-persistent': () => rotation(0.9),
  'rotation-random': () => rotation(0),
  'relative-strength-lines': () => {
    const r = relativeStrength();
    return { series: [line('Leader', r.rsLeader, 3), line('Amplifier', r.rsAmplifier, 3)], xLabel: 'Day', yFormat: whole, includeZero: false, xMarks: [84], note: 'Stock price divided by the index, both starting at 100. Simulated prices; the index peaks at the marked day.' };
  },
  'diversification-limit': () => {
    const n = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50];
    return { series: [0.6, 0.3, 0.1].map((c) => ({ label: `Correlation ${c}`, points: n.map((k) => [k, equalPortfolioVol(k, 0.35, c) * 100] as [number, number]) })), xLabel: 'Number of stocks, each with 35% volatility', yFormat: (v) => `${Math.round(v)}%`, note: HYPOTHETICAL };
  },
  'correlation-market-vol': () => ({
    series: [0.15, 0.25, 0.4].map((own) => ({ label: `Own volatility ${own * 100}%`, points: range(5, 45, 1).map((m) => [m, factorCorrelation(m / 100, own)] as [number, number]) })),
    xLabel: 'Volatility of the market (%)',
    yFormat: (v) => v.toFixed(1),
    note: HYPOTHETICAL,
  }),
  'value-by-growth-years': () => ({
    series: [
      { label: 'Value per share', points: range(1, 15, 1).map((y) => [y, valueByGrowthYears(y)] as [number, number]) },
      { label: 'Share price', points: range(1, 15, 1).map((y) => [y, 40] as [number, number]) },
    ],
    xLabel: 'Years of 10% growth before it slows to 3%',
    yFormat: (n) => `$${Math.round(n)}`,
    includeZero: false,
    note: HYPOTHETICAL,
  }),
  'order-participation': () => {
    const s = executionSlices();
    const hours = (i: number) => 9.75 + i / 2;
    return { series: [line('Equal slices (TWAP)', s.map((x) => x.twapShare * 100), 1, hours), line('Slices follow volume (VWAP)', s.map((x) => x.vwapShare * 100), 1, hours)], xLabel: 'Hour of the day (Eastern, 24-hour clock)', yFormat: (n) => `${Math.round(n)}%`, xFormat: (n) => `${Math.round(n)}`, note: 'Share of each half hour’s hypothetical volume taken by the order.' };
  },
  'survivorship': () => {
    const all = companies();
    const left = all.filter((c) => !c.failed);
    const start = SURVIVAL.lookback / 12;
    const cash = (v: number) => v * 10_000;
    return { series: [line('Buy the losers, survivors only', buyLosers(left), 3, (i) => start + i / 12, cash), line('Buy the losers, every company', buyLosers(all), 3, (i) => start + i / 12, cash), line('Hold everything', holdAll(all), 3, (i) => i / 12, cash)], xLabel: 'Years', yFormat: thousands, note: SIMULATED };
  },
  'system-equity': () => {
    const r = runSystem(systemMarket());
    const y = (i: number) => i / 252;
    return { series: [line('Trading system', r.equity, 21, y, (v) => (v / r.equity[0]!) * 100_000), line('Holding all 60 stocks', r.hold, 21, y, (v) => v * 100_000)], xLabel: 'Years', yFormat: thousands, includeZero: false, note: SIMULATED };
  },

  'hedged-straddle': () => {
    const vols = range(10, 45, 2.5);
    const runs = vols.map((v) => hedgedMany(v / 100, { runs: 600 }));
    const series = (label: string, pick: (r: (typeof runs)[number]) => number) => ({ label, points: vols.map((v, i) => [v, pick(runs[i]!) * 100] as [number, number]) });
    return { series: [series('95th percentile', (r) => r.high), series('Average', (r) => r.mean), series('5th percentile', (r) => r.low)], xLabel: 'Volatility realized over the month (%)', yFormat: dollars, xMarks: [25], note: 'Simulated: 600 price paths at each point, hedged once a day. The straddle was bought at 25% implied volatility.' };
  },
  'skew-curve': () => ({
    series: [
      { label: 'Skewed: a different volatility at each strike', points: range(82, 116, 1).map((k) => [k, skewVol(k) * 100] as [number, number]) },
      { label: 'Flat 25%', points: range(82, 116, 2).map((k) => [k, 25] as [number, number]) },
    ],
    xLabel: 'Strike (stock at $100)',
    yFormat: (n) => `${Math.round(n)}%`,
    includeZero: false,
    note: 'Hypothetical implied volatilities for a 30-day expiration.',
  }),
  'term-structure': () => ({
    series: (['stressed', 'calm'] as const).map((k) => ({ label: k === 'calm' ? 'Calm market' : 'Market under stress', points: TERM_DAYS.map((d, i) => [d, TERM[k][i]! * 100] as [number, number]) })),
    xLabel: 'Days to expiration',
    yFormat: (n) => `${Math.round(n)}%`,
    includeZero: false,
    note: 'Hypothetical at-the-money implied volatilities.',
  }),
  'book-stress': () => ({
    series: ([['Volatility unchanged', 0], ['Volatility up 15 points', 0.15]] as const).map(([label, shift]) => ({ label, points: range(-12, 12, 1).map((m) => [m, stress(m / 100, shift)] as [number, number]) })),
    xLabel: 'Move of the index (%)',
    xFormat: whole,
    yFormat: thousands,
    note: HYPOTHETICAL,
  }),
  'gamma-by-level': () => ({
    series: [{ label: 'Total gamma exposure per 1% move', points: range(5600, 6400, 25).map((s) => [s, gammaExposure(s).total / 1e6] as [number, number]) }],
    xLabel: 'Index level',
    yFormat: (n) => `${n < 0 ? '−' : ''}$${Math.abs(Math.round(n) / 1000)}B`,
    xMarks: [GEX.spot],
    note: 'From the hypothetical chain, assuming that dealers are long every call and short every put.',
  }),
  'portfolio-protection': () => {
    const moves = range(-25, 15, 2.5);
    const row = (label: string, key: 'stocks' | 'put' | 'spread' | 'collar') => ({ label, points: moves.map((m) => [m, protectedOutcome(m / 100)[key]] as [number, number]) });
    return { series: [row('No hedge', 'stocks'), row('Puts', 'put'), row('Put spread', 'spread'), row('Collar', 'collar')], xLabel: `Move of the index over ${PROTECT.days} days (%)`, yFormat: thousands, xFormat: whole, note: HYPOTHETICAL };
  },
  'earnings-morning': () => {
    const moves = range(-15, 15, 1);
    const row = (label: string, key: keyof typeof EARNINGS_TRADES) => ({ label, points: moves.map((m) => [m, nextMorning(EARNINGS_TRADES[key], m / 100)] as [number, number]) });
    return { series: [row('Long straddle', 'straddle'), row('Iron condor', 'condor'), row('Call spread', 'spread'), row('Calendar', 'calendar')], xLabel: 'Move of the stock on the report (%)', yFormat: dollars, xFormat: whole, note: HYPOTHETICAL };
  },
  'expected-value-by-vol': () => {
    const vols = range(12, 40, 2);
    const row = (label: string, legs: typeof CONDOR) => ({ label, points: vols.map((v) => [v, expectation(legs, [{ weight: 1, vol: v / 100 }]).ev] as [number, number]) });
    return { series: [row('Short strangle', STRANGLE), row('Iron condor', CONDOR)], xLabel: 'Volatility that really follows (%)', yFormat: dollars, xMarks: [25], note: HYPOTHETICAL };
  },
  'put-selling': () => {
    const m = putMarket();
    const x = (i: number) => i / 12;
    return { series: [line('Selling a put every month', sellPuts(m).equity, 1, x, (v) => v * 100_000), line('Holding the index', holdMonths(m).equity, 1, x, (v) => v * 100_000)], xLabel: 'Years', yFormat: thousands, includeZero: false, xMarks: [5], note: SIMULATED };
  },
};
