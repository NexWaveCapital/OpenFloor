/**
 * Market profile (TPO) chart: one letter per 30-minute period at every price the period traded,
 * with the point of control, value area and initial balance marked. Returns an SVG string.
 */
import type { TpoProfile } from './indicators';

export interface TpoChartOptions {
  id: string;
  title: string;
  desc: string;
  digits?: number;
}

const esc = (s: string) => s.replace(/[<>&"]/g, '');

export function tpoSvg(p: TpoProfile, o: TpoChartOptions): string {
  const id = o.id.replace(/[^a-zA-Z0-9_-]/g, '');
  const rows = [...p.rows].sort((a, b) => b.price - a.price);
  const maxLetters = Math.max(...rows.map((r) => r.letters.length), 1);
  const rowH = 17;
  const cellW = 13;
  const labelW = 64;
  const ibW = 30;
  const top = 26;
  const gridX = labelW + ibW;
  // Tall, narrow profiles keep the width of a ten-letter one, so the heading fits and letters stay the same size.
  const W = gridX + Math.max(maxLetters, 10) * cellW + 100;
  const H = top + rows.length * rowH + 12;
  const digits = o.digits ?? (rows.every((r) => Number.isInteger(r.price)) ? 0 : 2);
  const yOf = (price: number) => top + rows.findIndex((r) => r.price === price) * rowH;

  const parts: string[] = [];
  // Value area shading behind the letters.
  const vaTop = yOf(p.vah);
  const vaBottom = yOf(p.val) + rowH;
  parts.push(`<rect class="tpo-va" x="${gridX - 3}" y="${vaTop}" width="${maxLetters * cellW + 6}" height="${vaBottom - vaTop}"/>`);
  parts.push(`<text class="cc-label tpo-note" x="${gridX + maxLetters * cellW + 10}" y="${vaTop + 12}">Value area high</text>`);
  parts.push(`<text class="cc-label tpo-note" x="${gridX + maxLetters * cellW + 10}" y="${vaBottom - 4}">Value area low</text>`);

  rows.forEach((r, k) => {
    const y = top + k * rowH;
    const isPoc = r.price === p.poc;
    if (isPoc) parts.push(`<rect class="tpo-poc" x="${gridX - 3}" y="${y}" width="${r.letters.length * cellW + 6}" height="${rowH}"/>`);
    parts.push(`<text class="tpo-price" x="${labelW - 6}" y="${y + rowH / 2}" dy="0.35em" text-anchor="end">${r.price.toFixed(digits)}</text>`);
    parts.push(
      `<text class="tpo-letters${isPoc ? ' tpo-letters--poc' : ''}" y="${y + rowH / 2}" dy="0.35em">${[...r.letters]
        .map((ch, i) => `<tspan x="${gridX + i * cellW + cellW / 2}" text-anchor="middle">${ch}</tspan>`)
        .join('')}</text>`,
    );
    if (isPoc) parts.push(`<text class="cc-label tpo-note" x="${gridX + r.letters.length * cellW + 10}" y="${y + rowH / 2}" dy="0.35em">Point of control</text>`);
  });

  // Initial balance bracket: the first two periods' range.
  const inIb = rows.filter((r) => r.price <= p.ibHigh + 1e-9 && r.price >= p.ibLow - 1e-9);
  if (inIb.length) {
    const y0 = yOf(inIb[0]!.price) + 2;
    const y1 = yOf(inIb[inIb.length - 1]!.price) + rowH - 2;
    const x = labelW + 18;
    const mid = (y0 + y1) / 2;
    parts.push(`<path class="tpo-ib" d="M${x + 6} ${y0} H${x} V${y1} H${x + 6}"/>`);
    parts.push(`<text class="cc-panel-title" x="${labelW + 9}" y="${mid}" text-anchor="middle" transform="rotate(-90 ${labelW + 9} ${mid})">Initial balance</text>`);
  }
  parts.push(`<text class="cc-panel-title" x="${gridX}" y="14">Periods (A = first 30 minutes)</text>`);

  return `<svg class="payoff-svg tpo-svg" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t ${id}-d" preserveAspectRatio="xMinYMin meet">
<title id="${id}-t">${esc(o.title)}</title><desc id="${id}-d">${esc(o.desc)}</desc>
${parts.join('\n')}
</svg>`;
}
