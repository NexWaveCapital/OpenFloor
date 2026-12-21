/**
 * Profit-and-loss curves for a position at several points in time before expiration, from
 * Black-Scholes with volatility and rates held constant. Shared by the HorizonChart lesson diagram
 * (at build time) and the option payoff calculator (in the browser).
 */
import { horizonPnl } from './pricing';
import { money, priceRange, type Leg } from './options';
import type { LineSeries } from './linechart';

export interface HorizonOptions {
  /** Days to expiration for legs that do not set their own. */
  days: number;
  /** Days from today at which to draw a curve. 0 is today. */
  horizons: number[];
  vol: number;
  rate: number;
  min?: number;
  max?: number;
  steps?: number;
}

export interface HorizonResult {
  series: LineSeries[];
  /** Plain-text summary for screen readers: each curve's value at the range ends and strikes. */
  desc: string;
  strikes: number[];
  min: number;
  max: number;
}

/** Names a curve by how far it sits from expiration ("Today (30 days to expiration)", "At expiration"). */
export function horizonLabel(h: number, first: number, last: number): string {
  const target = first < last ? 'the near-term expiration' : 'expiration';
  if (h >= last) return 'At expiration';
  if (h === first && first < last) return `At the near-term expiration (day ${h})`;
  if (h === 0) return `Today (${first} days to ${target})`;
  return `${first - h} days to ${target}`;
}

export function horizonSeries(legs: Leg[], o: HorizonOptions): HorizonResult {
  const [defMin, defMax] = priceRange(legs);
  const min = o.min ?? defMin;
  const max = o.max ?? defMax;
  const optionDays = legs.filter((l) => l.kind !== 'stock').map((l) => l.days ?? o.days);
  const first = optionDays.length ? Math.min(...optionDays) : o.days;
  const last = optionDays.length ? Math.max(...optionDays) : o.days;
  const strikes = [...new Set(legs.filter((l) => l.kind !== 'stock').map((l) => l.strike))].sort((a, b) => a - b);

  const steps = o.steps ?? 160;
  const xs = [...new Set([...Array.from({ length: steps + 1 }, (_, i) => min + ((max - min) * i) / steps), ...strikes])]
    .filter((x) => x >= min && x <= max)
    .sort((a, b) => a - b);
  const at = (x: number, h: number) => horizonPnl(legs, x, { elapsed: h, days: o.days, vol: o.vol, rate: o.rate });

  const series = o.horizons.map((h) => ({
    label: horizonLabel(h, first, last),
    points: xs.map((x) => [x, at(x, h)] as [number, number]),
  }));

  const probes = [min, ...strikes.filter((k) => k > min && k < max), max];
  const price = (p: number) => `$${Number.isInteger(p) ? p : p.toFixed(2)}`;
  const desc =
    `Model profit and loss at ${Math.round(o.vol * 100)}% volatility, by underlying price. ` +
    series
      .map((s, i) => `${s.label}: ` + probes.map((p) => `${money(Math.round(at(p, o.horizons[i]!)))} at ${price(p)}`).join(', ') + '.')
      .join(' ');

  return { series, desc, strikes, min, max };
}

/** Today, halfway and expiration: the three curves the payoff calculator draws. */
export function defaultHorizons(days: number): number[] {
  const half = Math.round(days / 2);
  return [...new Set([0, half, days])].filter((h) => h >= 0 && h <= days);
}
