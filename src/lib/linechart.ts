/**
 * Small, dependency-free line chart renderer shared by lesson diagrams and tools.
 * Returns an SVG string, so it works at build time and in the browser alike.
 * Series are told apart by dash pattern as well as colour, so the chart still
 * reads without colour vision.
 */

export interface LineSeries {
  label: string;
  points: [number, number][];
}

export interface LineChartOptions {
  id: string;
  title: string;
  /** Plain-language summary for screen readers. */
  desc: string;
  width?: number;
  height?: number;
  /** Draw the x axis from high to low (for "days to expiration"). */
  xReverse?: boolean;
  xLabel?: string;
  yFormat?: (n: number) => string;
  xFormat?: (n: number) => string;
  /** Dashed vertical reference lines, such as strikes. */
  xMarks?: number[];
  /** Keep zero on the y axis (the default, for profit and loss). Set false for price levels. */
  includeZero?: boolean;
}

export const SERIES_CLASSES = ['lc-s1', 'lc-s2', 'lc-s3', 'lc-s4'] as const;

export function niceStep(range: number, target: number): number {
  const raw = range / Math.max(1, target);
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const step = norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10;
  return step * mag;
}

const esc = (s: string) => s.replace(/[<>&"]/g, '');

export function lineSvg(series: LineSeries[], o: LineChartOptions): string {
  const width = o.width ?? 640;
  const height = o.height ?? 300;
  const id = o.id.replace(/[^a-zA-Z0-9_-]/g, '');
  const pad = { top: 16, right: 18, bottom: o.xLabel ? 50 : 34, left: 56 };
  const w = width - pad.left - pad.right;
  const h = height - pad.top - pad.bottom;
  const yFmt = o.yFormat ?? ((n: number) => `$${n % 1 === 0 ? n : n.toFixed(2)}`);
  const xFmt = o.xFormat ?? ((n: number) => String(n));

  const all = series.flatMap((s) => s.points);
  if (!all.length) return '';
  const xMin = Math.min(...all.map((p) => p[0]));
  const xMax = Math.max(...all.map((p) => p[0]));
  // The y axis always includes zero, so profit-and-loss charts show their zero line.
  const zero = o.includeZero ?? true;
  let yMin = Math.min(...(zero ? [0] : []), ...all.map((p) => p[1]));
  let yMax = Math.max(...(zero ? [0] : []), ...all.map((p) => p[1]));
  if (yMax - yMin < 1e-9) yMax = yMin + 1;
  const yPad = (yMax - yMin) * 0.08;
  yMax += yPad;
  if (yMin < 0 || !zero) yMin -= yPad;

  const sx = (x: number) => {
    const t = (x - xMin) / (xMax - xMin || 1);
    return pad.left + (o.xReverse ? 1 - t : t) * w;
  };
  const sy = (y: number) => pad.top + (1 - (y - yMin) / (yMax - yMin)) * h;
  const f = (n: number) => n.toFixed(1);

  // Adding 0.1 repeatedly drifts (0.30000000000000004), so ticks are rounded before they are printed.
  const tidy = (n: number) => Number(n.toPrecision(12));
  const xStep = niceStep(xMax - xMin, Math.max(3, Math.round(w / 80)));
  const xTicks: number[] = [];
  for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax + 1e-9; x += xStep) xTicks.push(tidy(x));
  const yStep = niceStep(yMax - yMin, 5);
  const yTicks: number[] = [];
  for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax + 1e-9; y += yStep) yTicks.push(Math.abs(y) < 1e-9 ? 0 : tidy(y));

  const paths = series
    .map((s, i) => {
      const d = s.points.map(([x, y], j) => `${j ? 'L' : 'M'}${f(sx(x))} ${f(sy(y))}`).join(' ');
      return `<path class="lc-line ${SERIES_CLASSES[i % SERIES_CLASSES.length]}" d="${d}"><title>${esc(s.label)}</title></path>`;
    })
    .join('');

  return `<svg class="payoff-svg line-svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="${id}-t ${id}-d" preserveAspectRatio="xMidYMid meet">
<title id="${id}-t">${esc(o.title)}</title><desc id="${id}-d">${esc(o.desc)}</desc>
<g class="pf-grid">${yTicks.map((y) => `<line x1="${pad.left}" x2="${pad.left + w}" y1="${f(sy(y))}" y2="${f(sy(y))}"/>`).join('')}</g>
<g class="pf-ylabels">${yTicks.map((y) => `<text x="${pad.left - 8}" y="${f(sy(y))}" dy="0.32em" text-anchor="end">${yFmt(y)}</text>`).join('')}</g>
<g class="pf-xlabels">${xTicks.map((x) => `<text x="${f(sx(x))}" y="${pad.top + h + 20}" text-anchor="middle">${xFmt(x)}</text>`).join('')}</g>
${o.xLabel ? `<text class="lc-axis" x="${pad.left + w / 2}" y="${height - 8}" text-anchor="middle">${esc(o.xLabel)}</text>` : ''}
<line class="pf-zero" x1="${pad.left}" x2="${pad.left + w}" y1="${f(sy(0))}" y2="${f(sy(0))}"/>
${(o.xMarks ?? [])
  .filter((x) => x > xMin && x < xMax)
  .map((x) => `<line class="pf-strike" x1="${f(sx(x))}" x2="${f(sx(x))}" y1="${pad.top}" y2="${pad.top + h}"/>`)
  .join('')}
${paths}
</svg>`;
}
