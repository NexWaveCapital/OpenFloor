/**
 * Draws the model's distribution of prices at the end of a period, with the one- and
 * two-standard-deviation ranges shaded. Used by the expected move calculator, at build time for
 * the first paint and in the browser after each change. Only numbers are interpolated.
 */
import type { MoveStats } from './pricing';

export interface MoveChartOptions {
  id: string;
  spot: number;
  vol: number;
  rate?: number;
  width?: number;
  height?: number;
}

const fmt = (n: number) => (n >= 1000 ? Math.round(n).toLocaleString('en-US') : n >= 100 ? n.toFixed(1) : n.toFixed(2));

export function moveSvg(stats: MoveStats, o: MoveChartOptions): string {
  const width = o.width ?? 640;
  const height = o.height ?? 240;
  const id = o.id.replace(/[^a-zA-Z0-9_-]/g, '');
  const pad = { top: 14, right: 16, bottom: 46, left: 16 };
  const w = width - pad.left - pad.right;
  const h = height - pad.top - pad.bottom;
  const { spot, vol } = o;
  const T = stats.years;
  const rate = o.rate ?? 0;
  const sdLog = vol * Math.sqrt(T);
  const mu = Math.log(spot) + (rate - (vol * vol) / 2) * T;
  const density = (x: number) =>
    x <= 0 || sdLog <= 0 ? 0 : Math.exp(-((Math.log(x) - mu) ** 2) / (2 * sdLog * sdLog)) / (x * sdLog * Math.sqrt(2 * Math.PI));

  const lo = Math.max(spot * 0.001, spot - 3.2 * stats.move);
  const hi = spot + 3.4 * stats.move;
  const n = 200;
  const xs = Array.from({ length: n + 1 }, (_, i) => lo + ((hi - lo) * i) / n);
  const ys = xs.map(density);
  const yMax = Math.max(...ys) * 1.08 || 1;
  const sx = (x: number) => pad.left + ((x - lo) / (hi - lo)) * w;
  const sy = (y: number) => pad.top + (1 - y / yMax) * h;
  const f = (v: number) => v.toFixed(1);

  const area = (a: number, b: number) => {
    const from = Math.max(lo, a);
    const to = Math.min(hi, b);
    if (to <= from) return '';
    const pts = xs.filter((x) => x > from && x < to);
    const path = [from, ...pts, to].map((x) => `L${f(sx(x))} ${f(sy(density(x)))}`).join(' ');
    return `M${f(sx(from))} ${f(sy(0))} ${path} L${f(sx(to))} ${f(sy(0))} Z`;
  };
  const curve = xs.map((x, i) => `${i ? 'L' : 'M'}${f(sx(x))} ${f(sy(ys[i]))}`).join(' ');

  const marks = [
    { x: stats.twoSd[0], label: '−2 SD' },
    { x: stats.oneSd[0], label: '−1 SD' },
    { x: spot, label: 'Now' },
    { x: stats.oneSd[1], label: '+1 SD' },
    { x: stats.twoSd[1], label: '+2 SD' },
  ].filter((m) => m.x > lo && m.x < hi);

  const desc =
    `Model distribution of the price after ${Math.round(T * 365)} calendar days. ` +
    `One standard deviation: ${fmt(stats.oneSd[0])} to ${fmt(stats.oneSd[1])}, about ${Math.round(stats.pInsideOne * 100)}% of outcomes. ` +
    `Two standard deviations: ${fmt(Math.max(0, stats.twoSd[0]))} to ${fmt(stats.twoSd[1])}, about ${Math.round(stats.pInsideTwo * 100)}%.`;

  return `<svg class="payoff-svg move-svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="${id}-t ${id}-d" preserveAspectRatio="xMidYMid meet">
<title id="${id}-t">Range of prices implied by the volatility</title><desc id="${id}-d">${desc}</desc>
<path class="mv-two" d="${area(stats.twoSd[0], stats.twoSd[1])}"/>
<path class="mv-one" d="${area(stats.oneSd[0], stats.oneSd[1])}"/>
<line class="pf-zero" x1="${pad.left}" x2="${pad.left + w}" y1="${f(sy(0))}" y2="${f(sy(0))}"/>
<path class="pf-line" d="${curve}"/>
${marks
  .map(
    (m) =>
      `<line class="pf-strike" x1="${f(sx(m.x))}" x2="${f(sx(m.x))}" y1="${pad.top}" y2="${f(sy(0))}"/>` +
      `<text x="${f(sx(m.x))}" y="${f(sy(0) + 16)}" text-anchor="middle">${fmt(m.x)}</text>` +
      `<text class="mv-label" x="${f(sx(m.x))}" y="${f(sy(0) + 32)}" text-anchor="middle">${m.label}</text>`,
  )
  .join('')}
</svg>`;
}
