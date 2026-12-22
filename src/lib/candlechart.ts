/**
 * Price chart renderer for lessons: candlesticks, OHLC bars or a close line, with optional volume,
 * indicator overlays, bands, support and resistance levels, zones, trendlines, markers, a lower
 * indicator panel and a side volume profile. Returns an SVG string with a title and description
 * for screen readers. Up candles are hollow and down candles filled, so direction reads without
 * colour; overlays differ by dash pattern as well as colour.
 */
import type { Bar } from './marketdata';
import type { Series } from './indicators';
import { niceStep } from './linechart';

export type Style = 1 | 2 | 3 | 4;

export interface Overlay {
  label: string;
  values: Series;
  style?: Style;
}

export interface Band {
  label: string;
  upper: Series;
  lower: Series;
}

export interface Level {
  price: number;
  label?: string;
  kind?: 'support' | 'resistance' | 'neutral';
  /** First and last bar the line spans; defaults to the whole chart. */
  from?: number;
  to?: number;
  /** Put the label at the right end of the line instead of the left. */
  labelAt?: 'start' | 'end';
}

export interface Zone {
  from: number;
  to?: number;
  top: number;
  bottom: number;
  label?: string;
  kind?: 'demand' | 'supply' | 'neutral';
  /** Put the label under the zone instead of above it. */
  labelBelow?: boolean;
}

export interface Segment {
  /** [bar index, price] at each end. */
  from: [number, number];
  to: [number, number];
  label?: string;
  /** Continue the line to the right edge of the chart. */
  extend?: boolean;
}

export interface Marker {
  i: number;
  label: string;
  /** Place the marker above the high or below the low. */
  at?: 'high' | 'low';
}

export interface Span {
  from: number;
  to: number;
  label?: string;
}

export interface Panel {
  title: string;
  lines: Overlay[];
  hist?: Series;
  /** Horizontal guides, such as 30 and 70 for RSI. */
  guides?: number[];
  min?: number;
  max?: number;
}

export interface SideProfile {
  rows: { price: number; volume: number }[];
  poc?: number;
  vah?: number;
  val?: number;
  title?: string;
}

export interface CandleChartOptions {
  id: string;
  title: string;
  desc: string;
  width?: number;
  type?: 'candle' | 'ohlc' | 'line';
  volume?: boolean;
  overlays?: Overlay[];
  bands?: Band[];
  levels?: Level[];
  zones?: Zone[];
  segments?: Segment[];
  markers?: Marker[];
  spans?: Span[];
  panel?: Panel;
  profile?: SideProfile;
  /** Decimal places for prices on the axis and labels. */
  digits?: number;
  /** Label under the x axis, such as "Each candle is one trading day". */
  xTitle?: string;
  /** Price area height in SVG units. */
  priceHeight?: number;
}

export const STYLE_CLASSES = ['lc-s1', 'lc-s2', 'lc-s3', 'lc-s4'] as const;

const esc = (s: string) => s.replace(/[<>&"]/g, '');
const f = (n: number) => n.toFixed(1);

export function candleSvg(bars: Bar[], o: CandleChartOptions): string {
  const id = o.id.replace(/[^a-zA-Z0-9_-]/g, '');
  const W = o.width ?? 720;
  const compact = W < 520;
  const digits = o.digits ?? 2;
  const n = bars.length;
  const axisW = compact ? 46 : 58;
  const profileW = o.profile ? Math.round(W * (compact ? 0.2 : 0.16)) : 0;
  const left = 8;
  const plotR = W - axisW - profileW;
  const plotW = plotR - left;
  const top = 12;
  const priceH = o.priceHeight ?? (compact ? 230 : 290);
  const volH = o.volume ? (compact ? 52 : 64) : 0;
  const panelH = o.panel ? (compact ? 96 : 120) : 0;
  const gap = 12;
  const volTop = top + priceH + (o.volume ? gap : 0);
  const panelTop = volTop + volH + (o.panel ? gap : 0);
  const axisY = panelTop + panelH + 18;
  const H = axisY + (o.xTitle ? 24 : 8);

  const step = plotW / n;
  const bw = Math.max(1.5, Math.min(step * 0.64, 14));
  const x = (i: number) => left + step * i + step / 2;

  // Price range: bars plus anything drawn on the price area.
  const prices: number[] = bars.flatMap((b) => [b.h, b.l]);
  for (const ov of o.overlays ?? []) for (const v of ov.values) if (v != null) prices.push(v);
  for (const b of o.bands ?? []) for (const v of [...b.upper, ...b.lower]) if (v != null) prices.push(v);
  for (const l of o.levels ?? []) prices.push(l.price);
  for (const z of o.zones ?? []) prices.push(z.top, z.bottom);
  for (const s of o.segments ?? []) prices.push(s.from[1], s.to[1]);
  let lo = Math.min(...prices);
  let hi = Math.max(...prices);
  const padP = (hi - lo || 1) * 0.07;
  lo -= padP;
  hi += padP;
  // Leave room for marker labels so they never run into the time axis or off the top.
  const room = 30;
  for (const m of o.markers ?? []) {
    const b = bars[m.i];
    if (!b) continue;
    const r = hi - lo;
    if (m.at === 'low') {
      const need = (room * r) / priceH - (b.l - lo);
      if (need > 0) lo -= need / (1 - room / priceH);
    } else {
      const need = (room * r) / priceH - (hi - b.h);
      if (need > 0) hi += need / (1 - room / priceH);
    }
  }
  const y = (p: number) => top + (1 - (p - lo) / (hi - lo)) * priceH;

  const yStep = niceStep(hi - lo, compact ? 4 : 6);
  const tickDigits = Math.max(0, Math.min(digits, -Math.floor(Math.log10(yStep) + 1e-9)));
  const ticks: number[] = [];
  for (let p = Math.ceil(lo / yStep) * yStep; p <= hi + 1e-9; p += yStep) ticks.push(p);

  const parts: string[] = [];
  parts.push(
    `<g class="pf-grid">${ticks.map((p) => `<line x1="${left}" x2="${plotR}" y1="${f(y(p))}" y2="${f(y(p))}"/>`).join('')}</g>`,
    `<g class="cc-axis">${ticks.map((p) => `<text x="${W - axisW + 6}" y="${f(y(p))}" dy="0.32em">${p.toFixed(tickDigits)}</text>`).join('')}</g>`,
  );

  // Background annotations first, so candles sit on top.
  (o.spans ?? []).forEach((s, k) => {
    const x0 = x(s.from) - step / 2;
    const x1 = x(s.to) + step / 2;
    // Alternate the shade so that neighbouring spans stay distinguishable.
    parts.push(`<rect class="cc-span${k % 2 ? ' cc-span--alt' : ''}" x="${f(x0)}" y="${top}" width="${f(x1 - x0)}" height="${priceH}"/>`);
    if (s.label) {
      // Keep the label inside the plot: centre it on the span unless that would run past an edge.
      const half = s.label.length * 3.4;
      const mid = (x0 + x1) / 2;
      const anchor = mid - half < left ? 'start' : mid + half > plotR ? 'end' : 'middle';
      const lx = anchor === 'start' ? Math.max(x0, left) + 3 : anchor === 'end' ? Math.min(x1, plotR) - 3 : mid;
      parts.push(`<text class="cc-label cc-span-label" x="${f(lx)}" y="${top + 12}" text-anchor="${anchor}">${esc(s.label)}</text>`);
    }
  });
  for (const z of o.zones ?? []) {
    const x0 = x(z.from) - step / 2;
    const x1 = z.to != null ? x(z.to) + step / 2 : plotR;
    parts.push(`<rect class="cc-zone cc-zone--${z.kind ?? 'neutral'}" x="${f(x0)}" y="${f(y(z.top))}" width="${f(x1 - x0)}" height="${f(y(z.bottom) - y(z.top))}"/>`);
    if (z.label) parts.push(`<text class="cc-label" x="${f(x0 + 4)}" y="${f(z.labelBelow ? y(z.bottom) + 14 : y(z.top) - 5)}">${esc(z.label)}</text>`);
  }
  for (const b of o.bands ?? []) {
    const idx = bars.map((_, i) => i).filter((i) => b.upper[i] != null && b.lower[i] != null);
    if (idx.length > 1) {
      const upper = idx.map((i, k) => `${k ? 'L' : 'M'}${f(x(i))} ${f(y(b.upper[i]!))}`).join(' ');
      const lower = [...idx].reverse().map((i) => `L${f(x(i))} ${f(y(b.lower[i]!))}`).join(' ');
      parts.push(`<path class="cc-band" d="${upper} ${lower} Z"><title>${esc(b.label)}</title></path>`);
    }
  }

  // Price bars.
  const candles = bars
    .map((b, i) => {
      const dir = b.c >= b.o ? 'up' : 'down';
      const cx = f(x(i));
      if (o.type === 'line') return '';
      if (o.type === 'ohlc') {
        return `<g class="cc-${dir}"><line x1="${cx}" x2="${cx}" y1="${f(y(b.h))}" y2="${f(y(b.l))}"/><line x1="${f(x(i) - bw / 2)}" x2="${cx}" y1="${f(y(b.o))}" y2="${f(y(b.o))}"/><line x1="${cx}" x2="${f(x(i) + bw / 2)}" y1="${f(y(b.c))}" y2="${f(y(b.c))}"/></g>`;
      }
      const bodyTop = y(Math.max(b.o, b.c));
      const bodyH = Math.max(1, Math.abs(y(b.o) - y(b.c)));
      return `<g class="cc-${dir}"><line x1="${cx}" x2="${cx}" y1="${f(y(b.h))}" y2="${f(y(b.l))}"/><rect x="${f(x(i) - bw / 2)}" y="${f(bodyTop)}" width="${f(bw)}" height="${f(bodyH)}"/></g>`;
    })
    .join('');
  parts.push(`<g class="cc-bars">${candles}</g>`);
  if (o.type === 'line') {
    parts.push(`<path class="cc-close" d="${bars.map((b, i) => `${i ? 'L' : 'M'}${f(x(i))} ${f(y(b.c))}`).join(' ')}"/>`);
  }

  const linePath = (values: Series, yf: (v: number) => number) => {
    let d = '';
    let pen = false;
    values.forEach((v, i) => {
      if (v == null) {
        pen = false;
        return;
      }
      d += `${pen ? 'L' : 'M'}${f(x(i))} ${f(yf(v))} `;
      pen = true;
    });
    return d.trim();
  };
  (o.overlays ?? []).forEach((ov, k) => {
    parts.push(`<path class="lc-line cc-overlay ${STYLE_CLASSES[((ov.style ?? k + 1) - 1) % 4]}" d="${linePath(ov.values, y)}"><title>${esc(ov.label)}</title></path>`);
  });

  for (const l of o.levels ?? []) {
    const x0 = l.from != null ? x(l.from) - step / 2 : left;
    const x1 = l.to != null ? x(l.to) + step / 2 : plotR;
    parts.push(`<line class="cc-level cc-level--${l.kind ?? 'neutral'}" x1="${f(x0)}" x2="${f(x1)}" y1="${f(y(l.price))}" y2="${f(y(l.price))}"/>`);
    if (l.label) {
      const atEnd = l.labelAt === 'end';
      parts.push(`<text class="cc-label" x="${f(atEnd ? x1 - 4 : x0 + 4)}" y="${f(y(l.price) - 5)}"${atEnd ? ' text-anchor="end"' : ''}>${esc(l.label)}</text>`);
    }
  }
  for (const s of o.segments ?? []) {
    const [i0, p0] = s.from;
    const [i1, p1] = s.to;
    let xe = x(i1);
    let pe = p1;
    if (s.extend && i1 !== i0) {
      const slope = (p1 - p0) / (i1 - i0);
      const iEnd = n - 1;
      xe = x(iEnd) + step / 2;
      pe = p0 + slope * (iEnd + 0.5 - i0);
    }
    parts.push(`<line class="cc-trend" x1="${f(x(i0))}" y1="${f(y(p0))}" x2="${f(xe)}" y2="${f(y(pe))}"/>`);
    if (s.label) parts.push(`<text class="cc-label" x="${f(Math.min(xe, plotR - 4))}" y="${f(y(pe) - 7)}" text-anchor="end">${esc(s.label)}</text>`);
  }
  for (const m of o.markers ?? []) {
    const b = bars[m.i];
    if (!b) continue;
    const below = m.at === 'low';
    const yy = below ? y(b.l) + 8 : y(b.h) - 8;
    const tri = below
      ? `M${f(x(m.i))} ${f(yy - 4)} l4 7 h-8 Z`
      : `M${f(x(m.i))} ${f(yy + 4)} l4 -7 h-8 Z`;
    const anchor = x(m.i) < left + 60 ? 'start' : x(m.i) > plotR - 60 ? 'end' : 'middle';
    parts.push(`<path class="cc-marker" d="${tri}"/><text class="cc-label cc-marker-label" x="${f(x(m.i))}" y="${f(below ? yy + 18 : yy - 10)}" text-anchor="${anchor}">${esc(m.label)}</text>`);
  }

  // Side profile.
  if (o.profile) {
    const p = o.profile;
    const maxV = Math.max(...p.rows.map((r) => r.volume), 1);
    const x0 = plotR + 4;
    const pw = profileW - 10;
    const rowsInView = p.rows.filter((r) => r.price >= lo && r.price <= hi);
    const rowH = rowsInView.length > 1 ? Math.abs(y(rowsInView[0]!.price) - y(rowsInView[1]!.price)) : 6;
    const bars2 = rowsInView
      .map((r) => {
        const inVa = p.vah != null && p.val != null && r.price <= p.vah + 1e-9 && r.price >= p.val - 1e-9;
        const cls = r.price === p.poc ? 'cc-prof cc-prof--poc' : inVa ? 'cc-prof cc-prof--va' : 'cc-prof';
        return `<rect class="${cls}" x="${f(x0)}" y="${f(y(r.price) - rowH * 0.45)}" width="${f((r.volume / maxV) * pw)}" height="${f(Math.max(1, rowH * 0.9))}"/>`;
      })
      .join('');
    parts.push(`<g>${bars2}</g>`, `<text class="cc-panel-title" x="${f(x0)}" y="${top + 2}" dy="0.7em">${esc(p.title ?? 'Volume')}</text>`);
    if (p.poc != null) {
      parts.push(`<line class="cc-poc" x1="${left}" x2="${f(plotR + profileW - 6)}" y1="${f(y(p.poc))}" y2="${f(y(p.poc))}"/>`);
    }
    for (const [label, price] of [['VAH', p.vah], ['VAL', p.val]] as const) {
      if (price == null) continue;
      parts.push(`<line class="cc-va" x1="${f(x0)}" x2="${f(plotR + profileW - 6)}" y1="${f(y(price))}" y2="${f(y(price))}"/>`);
      parts.push(`<text class="cc-label cc-va-label" x="${f(plotR + profileW - 8)}" y="${f(y(price) + (label === 'VAH' ? -4 : 12))}" text-anchor="end">${label}</text>`);
    }
    if (p.poc != null) parts.push(`<text class="cc-label cc-va-label" x="${f(plotR + profileW - 8)}" y="${f(y(p.poc) - 4)}" text-anchor="end">POC</text>`);
  }

  // Volume.
  if (o.volume) {
    const vMax = Math.max(...bars.map((b) => b.v), 1);
    const vy = (v: number) => volTop + volH - (v / vMax) * volH;
    parts.push(
      `<g class="cc-volume">${bars
        .map((b, i) => `<rect class="${b.c >= b.o ? 'cc-vol-up' : 'cc-vol-down'}" x="${f(x(i) - bw / 2)}" y="${f(vy(b.v))}" width="${f(bw)}" height="${f(volTop + volH - vy(b.v))}"/>`)
        .join('')}</g>`,
      `<text class="cc-panel-title" x="${left + 2}" y="${volTop}" dy="0.7em">Volume</text>`,
    );
  }

  // Lower indicator panel.
  if (o.panel) {
    const p = o.panel;
    const vals: number[] = [];
    for (const l of p.lines) for (const v of l.values) if (v != null) vals.push(v);
    for (const v of p.hist ?? []) if (v != null) vals.push(v);
    for (const g of p.guides ?? []) vals.push(g);
    let pLo = p.min ?? Math.min(...vals);
    let pHi = p.max ?? Math.max(...vals);
    if (p.min == null || p.max == null) {
      const pad = (pHi - pLo || 1) * 0.1;
      if (p.min == null) pLo -= pad;
      if (p.max == null) pHi += pad;
    }
    const py = (v: number) => panelTop + (1 - (v - pLo) / (pHi - pLo)) * panelH;
    parts.push(`<rect class="cc-panel-bg" x="${left}" y="${panelTop}" width="${plotW}" height="${panelH}"/>`);
    for (const g of p.guides ?? []) {
      parts.push(`<line class="cc-guide" x1="${left}" x2="${plotR}" y1="${f(py(g))}" y2="${f(py(g))}"/><text x="${W - axisW + 6}" y="${f(py(g))}" dy="0.32em" class="cc-axis-text">${g}</text>`);
    }
    if (!p.guides?.length) {
      // No reference lines: label a few round values so the panel has a scale.
      const pStep = niceStep(pHi - pLo, 3);
      const pDigits = Math.max(0, -Math.floor(Math.log10(pStep) + 1e-9));
      // Thousands are written as "20k", so contract counts fit beside the panel on a phone.
      const label = (v: number) => (pStep >= 1000 && Math.abs(v) > 1e-9 ? `${v < 0 ? '−' : ''}${Math.abs(v) / 1000}k` : v.toFixed(pDigits));
      const grid: string[] = [];
      for (let v = Math.ceil(pLo / pStep) * pStep; v <= pHi + 1e-9; v += pStep) {
        grid.push(`<line x1="${left}" x2="${plotR}" y1="${f(py(v))}" y2="${f(py(v))}"/>`);
        parts.push(`<text x="${W - axisW + 6}" y="${f(py(v))}" dy="0.32em" class="cc-axis-text">${label(v)}</text>`);
      }
      parts.push(`<g class="pf-grid">${grid.join('')}</g>`);
    }
    if (p.hist) {
      const z = py(0);
      parts.push(
        `<g>${p.hist
          .map((v, i) => (v == null ? '' : `<rect class="${v >= 0 ? 'cc-vol-up' : 'cc-vol-down'}" x="${f(x(i) - bw / 2)}" y="${f(Math.min(z, py(v)))}" width="${f(bw)}" height="${f(Math.abs(py(v) - z))}"/>`))
          .join('')}</g>`,
      );
    }
    p.lines.forEach((l, k) => {
      parts.push(`<path class="lc-line cc-overlay ${STYLE_CLASSES[((l.style ?? k + 1) - 1) % 4]}" d="${linePath(l.values, py)}"><title>${esc(l.label)}</title></path>`);
    });
    parts.push(`<text class="cc-panel-title" x="${left + 2}" y="${panelTop + 2}" dy="0.7em">${esc(p.title)}</text>`);
  }

  // X labels: bar labels, thinned so they never overlap.
  const minGap = compact ? 44 : 52;
  let lastX = -Infinity;
  const xl: string[] = [];
  bars.forEach((b, i) => {
    if (!b.label) return;
    const xx = x(i);
    if (xx - lastX < minGap || xx < left + 14 || xx > plotR - 14) return;
    lastX = xx;
    xl.push(`<text x="${f(xx)}" y="${axisY - 4}" text-anchor="middle">${esc(b.label)}</text>`);
  });
  parts.push(`<g class="cc-axis">${xl.join('')}</g>`);
  if (o.xTitle) parts.push(`<text class="lc-axis cc-axis" x="${f(left + plotW / 2)}" y="${H - 8}" text-anchor="middle">${esc(o.xTitle)}</text>`);

  return `<svg class="payoff-svg candle-svg" viewBox="0 0 ${W} ${f(H)}" role="img" aria-labelledby="${id}-t ${id}-d" preserveAspectRatio="xMidYMid meet">
<title id="${id}-t">${esc(o.title)}</title><desc id="${id}-d">${esc(o.desc)}</desc>
${parts.join('\n')}
</svg>`;
}
