/**
 * Expiration payoff math for multi-leg option positions. Pure functions, shared by the
 * static diagrams in lessons and the in-browser payoff calculator.
 */
export type LegKind = 'call' | 'put' | 'stock';
export type Side = 'long' | 'short';

export interface Leg {
  kind: LegKind;
  side: Side;
  /** Strike for options; entry price for stock. */
  strike: number;
  /** Premium per share for options; ignored for stock. */
  premium: number;
  /** Contracts for options; shares for stock. */
  quantity: number;
  /**
   * Calendar days to this leg's expiration, for positions whose legs expire on different dates
   * (calendar and diagonal spreads). Leave out when every leg shares one expiration. The
   * expiration payoff functions here ignore it; see `horizonPnl` in pricing.ts.
   */
  days?: number;
}

/** True when the legs do not all expire on the same day, so a single expiration payoff does not apply. */
export function hasMixedExpirations(legs: Leg[]): boolean {
  const days = new Set(legs.filter((l) => l.kind !== 'stock').map((l) => l.days ?? -1));
  return days.size > 1;
}

export const DEFAULT_MULTIPLIER = 100;

const sign = (side: Side) => (side === 'long' ? 1 : -1);

/** Profit or loss of one leg at expiration if the underlying settles at `price`. */
export function legPayoff(leg: Leg, price: number, multiplier = DEFAULT_MULTIPLIER): number {
  const s = sign(leg.side);
  if (leg.kind === 'stock') return s * (price - leg.strike) * leg.quantity;
  const intrinsic = leg.kind === 'call' ? Math.max(price - leg.strike, 0) : Math.max(leg.strike - price, 0);
  return s * (intrinsic - leg.premium) * leg.quantity * multiplier;
}

export function payoff(legs: Leg[], price: number, multiplier = DEFAULT_MULTIPLIER): number {
  return legs.reduce((sum, leg) => sum + legPayoff(leg, price, multiplier), 0);
}

/** Net premium paid (negative) or received (positive) when the position is opened. */
export function netPremium(legs: Leg[], multiplier = DEFAULT_MULTIPLIER): number {
  return legs
    .filter((l) => l.kind !== 'stock')
    .reduce((sum, l) => sum - sign(l.side) * l.premium * l.quantity * multiplier, 0);
}

/** Change in P&L per $1 move in the underlying, far above every strike. */
function slopeAbove(legs: Leg[], multiplier: number): number {
  return legs.reduce((sum, l) => {
    if (l.kind === 'stock') return sum + sign(l.side) * l.quantity;
    if (l.kind === 'call') return sum + sign(l.side) * l.quantity * multiplier;
    return sum;
  }, 0);
}

export interface PayoffSummary {
  /** null means unlimited. */
  maxProfit: number | null;
  /** Largest loss as a negative number; null means unlimited. */
  maxLoss: number | null;
  breakevens: number[];
  netPremium: number;
}

const EPS = 1e-9;

export function analyze(legs: Leg[], multiplier = DEFAULT_MULTIPLIER): PayoffSummary {
  const strikes = [...new Set(legs.filter((l) => l.kind !== 'stock').map((l) => l.strike))]
    .filter((k) => k > 0)
    .sort((a, b) => a - b);
  // The payoff is linear between these points, so extremes occur at them or at infinity.
  const points = [0, ...strikes];
  if (points.length === 1) points.push(Math.max(1, ...legs.map((l) => l.strike)));
  const values = points.map((p) => payoff(legs, p, multiplier));
  const slope = slopeAbove(legs, multiplier);

  const maxProfit = slope > EPS ? null : Math.max(...values);
  const maxLoss = slope < -EPS ? null : Math.min(...values);

  const breakevens: number[] = [];
  const add = (x: number) => {
    if (x >= 0 && !breakevens.some((b) => Math.abs(b - x) < 1e-6)) breakevens.push(x);
  };
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b] = [points[i]!, points[i + 1]!];
    const [va, vb] = [values[i]!, values[i + 1]!];
    if (Math.abs(va) < EPS && i > 0) add(a);
    if (va * vb < 0) add(a + (b - a) * (va / (va - vb)));
  }
  const last = points[points.length - 1]!;
  const vLast = values[values.length - 1]!;
  if (Math.abs(vLast) < EPS && points.length > 1) add(last);
  if (Math.abs(slope) > EPS) {
    const x = last - vLast / slope;
    if (x > last + 1e-9) add(x);
  }

  return {
    maxProfit: maxProfit === null ? null : round2(maxProfit),
    maxLoss: maxLoss === null ? null : round2(maxLoss),
    breakevens: breakevens.sort((a, b) => a - b).map(round2),
    netPremium: round2(netPremium(legs, multiplier)),
  };
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}

/* ---------- Diagram ---------- */

export interface ChartOptions {
  width?: number;
  height?: number;
  /** Price range to draw. Defaults to 25% either side of the strikes. */
  min?: number;
  max?: number;
  multiplier?: number;
  /** Prefix for SVG ids, unique per chart on a page. */
  id?: string;
  title?: string;
}

function niceStep(range: number, target: number): number {
  const raw = range / Math.max(1, target);
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const step = norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10;
  return step * mag;
}

export function money(n: number, opts: { sign?: boolean } = {}): string {
  const abs = Math.abs(n);
  const s = abs.toLocaleString('en-US', {
    minimumFractionDigits: abs % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
  if (n < 0) return `−$${s}`;
  return `${opts.sign && n > 0 ? '+' : ''}$${s}`;
}

export function priceRange(legs: Leg[]): [number, number] {
  const ks = legs.map((l) => l.strike).filter((k) => k > 0);
  if (ks.length === 0) return [0, 100];
  const lo = Math.min(...ks);
  const hi = Math.max(...ks);
  const pad = Math.max((hi - lo) * 0.6, hi * 0.15, 1);
  return [Math.max(0, lo - pad), hi + pad];
}

/**
 * Draws the expiration payoff as an SVG string. Only numbers are interpolated, so the
 * output is safe to insert as HTML.
 */
export function payoffSvg(legs: Leg[], options: ChartOptions = {}): string {
  const width = options.width ?? 640;
  const height = options.height ?? 320;
  const multiplier = options.multiplier ?? DEFAULT_MULTIPLIER;
  const id = (options.id ?? 'pf').replace(/[^a-zA-Z0-9_-]/g, '');
  const [defMin, defMax] = priceRange(legs);
  const min = options.min ?? defMin;
  const max = Math.max(options.max ?? defMax, min + 1);
  const pad = { top: 18, right: 16, bottom: 34, left: 64 };
  const w = width - pad.left - pad.right;
  const h = height - pad.top - pad.bottom;

  const strikes = legs.filter((l) => l.kind !== 'stock').map((l) => l.strike);
  const xs = [...new Set([min, max, ...strikes.filter((k) => k > min && k < max)])].sort((a, b) => a - b);
  const pts = xs.map((x) => [x, payoff(legs, x, multiplier)] as const);
  let yMin = Math.min(0, ...pts.map((p) => p[1]));
  let yMax = Math.max(0, ...pts.map((p) => p[1]));
  if (yMax - yMin < 1) {
    yMax += 1;
    yMin -= 1;
  }
  const yPad = (yMax - yMin) * 0.12;
  yMin -= yPad;
  yMax += yPad;

  const sx = (x: number) => pad.left + ((x - min) / (max - min)) * w;
  const sy = (y: number) => pad.top + (1 - (y - yMin) / (yMax - yMin)) * h;
  const f = (n: number) => n.toFixed(1);
  const zeroY = sy(0);

  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f(sx(x))} ${f(sy(y))}`).join(' ');
  const area = `M${f(sx(min))} ${f(zeroY)} ${pts.map(([x, y]) => `L${f(sx(x))} ${f(sy(y))}`).join(' ')} L${f(sx(max))} ${f(zeroY)} Z`;

  const xStep = niceStep(max - min, Math.max(3, Math.round(w / 90)));
  const xTicks: number[] = [];
  for (let x = Math.ceil(min / xStep) * xStep; x <= max + 1e-9; x += xStep) xTicks.push(x);
  const yStep = niceStep(yMax - yMin, 5);
  const yTicks: number[] = [];
  for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax + 1e-9; y += yStep) yTicks.push(Math.abs(y) < 1e-9 ? 0 : y);

  const summary = analyze(legs, multiplier);
  const bes = summary.breakevens.filter((b) => b > min && b < max);
  const title = options.title ?? 'Profit and loss at expiration';
  const desc = `Breakeven ${bes.length ? bes.map((b) => '$' + b).join(' and ') : 'none in range'}. Maximum profit ${
    summary.maxProfit === null ? 'unlimited' : money(summary.maxProfit)
  }. Maximum loss ${summary.maxLoss === null ? 'unlimited' : money(summary.maxLoss)}.`;

  return `<svg class="payoff-svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="${id}-t ${id}-d" preserveAspectRatio="xMidYMid meet">
<title id="${id}-t">${title.replace(/[<>&"]/g, '')}</title><desc id="${id}-d">${desc}</desc>
<defs>
<clipPath id="${id}-up"><rect x="${pad.left}" y="${pad.top}" width="${w}" height="${f(Math.max(0, zeroY - pad.top))}"/></clipPath>
<clipPath id="${id}-down"><rect x="${pad.left}" y="${f(zeroY)}" width="${w}" height="${f(Math.max(0, pad.top + h - zeroY))}"/></clipPath>
</defs>
<g class="pf-grid">${yTicks.map((y) => `<line x1="${pad.left}" x2="${pad.left + w}" y1="${f(sy(y))}" y2="${f(sy(y))}"/>`).join('')}</g>
<g class="pf-ylabels">${yTicks.map((y) => `<text x="${pad.left - 8}" y="${f(sy(y))}" dy="0.32em" text-anchor="end">${money(y)}</text>`).join('')}</g>
<g class="pf-xlabels">${xTicks.map((x) => `<text x="${f(sx(x))}" y="${height - 10}" text-anchor="middle">${x % 1 === 0 ? x : x.toFixed(2)}</text>`).join('')}</g>
<path class="pf-gain" d="${area}" clip-path="url(#${id}-up)"/>
<path class="pf-loss" d="${area}" clip-path="url(#${id}-down)"/>
<line class="pf-zero" x1="${pad.left}" x2="${pad.left + w}" y1="${f(zeroY)}" y2="${f(zeroY)}"/>
${[...new Set(strikes)].filter((k) => k > min && k < max).map((k) => `<line class="pf-strike" x1="${f(sx(k))}" x2="${f(sx(k))}" y1="${pad.top}" y2="${pad.top + h}"/>`).join('')}
<path class="pf-line" d="${line}"/>
${bes
  .map(
    (b) =>
      `<g class="pf-be"><circle cx="${f(sx(b))}" cy="${f(zeroY)}" r="4.5"/><text x="${f(sx(b))}" y="${f(zeroY - 10)}" text-anchor="middle">BE ${b % 1 === 0 ? b : b.toFixed(2)}</text></g>`,
  )
  .join('')}
</svg>`;
}

export interface Scenario {
  label: string;
  value: string;
  tone: 'gain' | 'loss' | 'flat';
}

export interface PayoffDescription {
  maxProfit: string;
  maxLoss: string;
  breakevens: string;
  netLabel: string;
  net: string;
  /** Profit or loss at the range ends, every strike and every breakeven. */
  scenarios: Scenario[];
}

/**
 * Text for the calculator's summary panel. Shared by the server render and the
 * browser, so the first paint and later updates read the same.
 */
export function describe(legs: Leg[], multiplier = DEFAULT_MULTIPLIER): PayoffDescription {
  const s = analyze(legs, multiplier);
  const [min, max] = priceRange(legs);
  const strikes = legs.map((l) => l.strike);
  const prices = [...new Set([min, ...strikes, ...s.breakevens, max].map((p) => Math.round(p * 100) / 100))].sort(
    (a, b) => a - b,
  );
  return {
    maxProfit: s.maxProfit === null ? 'Unlimited' : money(s.maxProfit),
    maxLoss: s.maxLoss === null ? 'Unlimited' : money(s.maxLoss),
    breakevens: s.breakevens.length ? s.breakevens.map((b) => money(b)).join(' and ') : 'None',
    netLabel: s.netPremium < 0 ? 'Net debit (paid)' : s.netPremium > 0 ? 'Net credit (received)' : 'Net premium',
    net: money(Math.abs(s.netPremium)),
    scenarios: prices.map((p) => {
      const v = payoff(legs, p, multiplier);
      const tone: Scenario['tone'] = v > 0.005 ? 'gain' : v < -0.005 ? 'loss' : 'flat';
      return {
        label: `$${p.toLocaleString('en-US', { maximumFractionDigits: 2 })}`,
        value: money(Math.round(v * 100) / 100, { sign: true }),
        tone,
      };
    }),
  };
}

/* ---------- Sharing a position in a URL ---------- */

/**
 * Encodes legs for the payoff calculator's `legs` query parameter, for example
 * "long-call-100-2.5-1,short-call-110-1-1" (side-kind-strike-premium-quantity).
 */
export function encodeLegs(legs: Leg[]): string {
  return legs.map((l) => [l.side, l.kind, l.strike, l.premium, l.quantity].join('-')).join(',');
}

/** Parses the `legs` query parameter. Returns null if any part is invalid or there are more than six legs. */
export function decodeLegs(value: string): Leg[] | null {
  const parts = value.split(',').filter(Boolean);
  if (parts.length === 0 || parts.length > 6) return null;
  const legs: Leg[] = [];
  for (const part of parts) {
    const m = /^(long|short)-(call|put|stock)-([\d.]+)-([\d.]+)-([\d.]+)$/.exec(part.trim());
    if (!m) return null;
    const [strike, premium, quantity] = [Number(m[3]), Number(m[4]), Number(m[5])];
    if (![strike, premium, quantity].every(Number.isFinite) || strike <= 0 || quantity <= 0) return null;
    legs.push({ side: m[1] as Side, kind: m[2] as LegKind, strike, premium, quantity });
  }
  return legs;
}
