/**
 * Technical indicators and volume statistics used by lesson charts and tests. Each follows the
 * textbook definition named in its comment, so the numbers in lessons can be checked by hand.
 * Values that are not defined yet (too few bars) are null.
 */
import { roundTo, type Bar } from './marketdata';

export type Series = (number | null)[];

/** Simple moving average of the last n values. */
export function sma(values: number[], n: number): Series {
  const out: Series = [];
  let sum = 0;
  for (let i = 0; i < values.length; i++) {
    sum += values[i]!;
    if (i >= n) sum -= values[i - n]!;
    out.push(i >= n - 1 ? sum / n : null);
  }
  return out;
}

/** Exponential moving average with smoothing 2 / (n + 1), seeded with the SMA of the first n values. */
export function ema(values: number[], n: number): Series {
  const k = 2 / (n + 1);
  const out: Series = [];
  let prev: number | null = null;
  for (let i = 0; i < values.length; i++) {
    if (i < n - 1) {
      out.push(null);
      continue;
    }
    if (prev === null) {
      let s = 0;
      for (let j = i - n + 1; j <= i; j++) s += values[j]!;
      prev = s / n;
    } else {
      prev = values[i]! * k + prev * (1 - k);
    }
    out.push(prev);
  }
  return out;
}

/** Relative Strength Index with Wilder's smoothing (J. Welles Wilder, 1978). */
export function rsi(closes: number[], n = 14): Series {
  const out: Series = closes.map(() => null);
  if (closes.length <= n) return out;
  let gain = 0;
  let loss = 0;
  for (let i = 1; i <= n; i++) {
    const d = closes[i]! - closes[i - 1]!;
    if (d > 0) gain += d;
    else loss -= d;
  }
  gain /= n;
  loss /= n;
  const value = () => (loss === 0 ? 100 : 100 - 100 / (1 + gain / loss));
  out[n] = value();
  for (let i = n + 1; i < closes.length; i++) {
    const d = closes[i]! - closes[i - 1]!;
    gain = (gain * (n - 1) + Math.max(d, 0)) / n;
    loss = (loss * (n - 1) + Math.max(-d, 0)) / n;
    out[i] = value();
  }
  return out;
}

/** MACD (Gerald Appel): EMA(fast) minus EMA(slow), a signal line EMA of that, and their difference. */
export function macd(closes: number[], fast = 12, slow = 26, signal = 9): { macd: Series; signal: Series; hist: Series } {
  const f = ema(closes, fast);
  const s = ema(closes, slow);
  const line: Series = closes.map((_, i) => (f[i] != null && s[i] != null ? f[i]! - s[i]! : null));
  const start = line.findIndex((v) => v != null);
  const sig: Series = closes.map(() => null);
  if (start >= 0) {
    const tail = ema(line.slice(start) as number[], signal);
    tail.forEach((v, j) => (sig[start + j] = v));
  }
  const hist: Series = line.map((v, i) => (v != null && sig[i] != null ? v - sig[i]! : null));
  return { macd: line, signal: sig, hist };
}

/** Bollinger Bands (John Bollinger): SMA plus and minus k population standard deviations. */
export function bollinger(closes: number[], n = 20, k = 2): { mid: Series; upper: Series; lower: Series } {
  const mid = sma(closes, n);
  const upper: Series = [];
  const lower: Series = [];
  for (let i = 0; i < closes.length; i++) {
    const m = mid[i];
    if (m == null) {
      upper.push(null);
      lower.push(null);
      continue;
    }
    let v = 0;
    for (let j = i - n + 1; j <= i; j++) v += (closes[j]! - m) ** 2;
    const sd = Math.sqrt(v / n);
    upper.push(m + k * sd);
    lower.push(m - k * sd);
  }
  return { mid, upper, lower };
}

/** True range: the largest of high minus low, and the gaps from the previous close. */
export function trueRange(bars: Bar[]): number[] {
  return bars.map((b, i) => {
    const pc = i ? bars[i - 1]!.c : b.c;
    return Math.max(b.h - b.l, Math.abs(b.h - pc), Math.abs(b.l - pc));
  });
}

/** Average True Range with Wilder's smoothing. */
export function atr(bars: Bar[], n = 14): Series {
  const tr = trueRange(bars);
  const out: Series = bars.map(() => null);
  if (bars.length < n) return out;
  let a = 0;
  for (let i = 0; i < n; i++) a += tr[i]!;
  a /= n;
  out[n - 1] = a;
  for (let i = n; i < bars.length; i++) {
    a = (a * (n - 1) + tr[i]!) / n;
    out[i] = a;
  }
  return out;
}

/**
 * Session volume-weighted average price from the typical price (high + low + close) / 3, with
 * bands at k volume-weighted standard deviations of that price.
 */
export function vwap(bars: Bar[], k = 1): { vwap: number[]; upper: number[]; lower: number[] } {
  let pv = 0;
  let vol = 0;
  let p2v = 0;
  const out = { vwap: [] as number[], upper: [] as number[], lower: [] as number[] };
  for (const b of bars) {
    const tp = (b.h + b.l + b.c) / 3;
    pv += tp * b.v;
    p2v += tp * tp * b.v;
    vol += b.v;
    const w = pv / vol;
    const sd = Math.sqrt(Math.max(0, p2v / vol - w * w));
    out.vwap.push(w);
    out.upper.push(w + k * sd);
    out.lower.push(w - k * sd);
  }
  return out;
}

export interface ProfileRow {
  price: number;
  volume: number;
}

export interface Profile {
  rows: ProfileRow[];
  /** Price with the most volume (point of control). */
  poc: number;
  /** Value area high and low: the range around the POC holding the chosen share of volume. */
  vah: number;
  val: number;
  total: number;
}

/**
 * Volume profile: each bar's volume spread evenly over the price levels it traded, in steps of
 * `step`. The value area grows from the point of control one level at a time, always adding the
 * neighbouring level with more volume, until it holds `share` of the total (70% by convention).
 */
export function volumeProfile(bars: Bar[], step: number, share = 0.7): Profile {
  const map = new Map<number, number>();
  for (const b of bars) {
    const lo = roundTo(b.l, step);
    const hi = roundTo(b.h, step);
    const levels = Math.round((hi - lo) / step) + 1;
    for (let k = 0; k < levels; k++) {
      const p = Number((lo + k * step).toFixed(6));
      map.set(p, (map.get(p) ?? 0) + b.v / levels);
    }
  }
  return profileFromMap(map, share);
}

function profileFromMap(map: Map<number, number>, share: number): Profile {
  const rows = [...map.entries()].map(([price, volume]) => ({ price, volume })).sort((a, b) => a.price - b.price);
  const total = rows.reduce((s, r) => s + r.volume, 0);
  let pocIdx = 0;
  rows.forEach((r, i) => {
    // Ties go to the level nearer the middle of the range, a common convention.
    const mid = (rows.length - 1) / 2;
    const best = rows[pocIdx]!;
    if (r.volume > best.volume + 1e-9 || (Math.abs(r.volume - best.volume) <= 1e-9 && Math.abs(i - mid) < Math.abs(pocIdx - mid))) pocIdx = i;
  });
  let lo = pocIdx;
  let hi = pocIdx;
  let inside = rows[pocIdx]?.volume ?? 0;
  while (inside < total * share && (lo > 0 || hi < rows.length - 1)) {
    const up = hi < rows.length - 1 ? rows[hi + 1]!.volume : -1;
    const down = lo > 0 ? rows[lo - 1]!.volume : -1;
    if (up >= down) inside += rows[++hi]!.volume;
    else inside += rows[--lo]!.volume;
  }
  return { rows, poc: rows[pocIdx]?.price ?? 0, vah: rows[hi]?.price ?? 0, val: rows[lo]?.price ?? 0, total };
}

export interface TpoRow {
  price: number;
  /** Letters of the periods that traded at this price, in order. */
  letters: string;
}

export interface TpoProfile {
  rows: TpoRow[];
  poc: number;
  vah: number;
  val: number;
  /** High and low of the first two periods (the initial balance). */
  ibHigh: number;
  ibLow: number;
}

/**
 * Market profile (time price opportunity) chart: one letter per period for every price level the
 * period traded. `periods` are groups of bars, usually 30 minutes each, lettered A, B, C...
 */
export function tpoProfile(periods: Bar[][], step: number, share = 0.7): TpoProfile {
  const letters = new Map<number, string>();
  const counts = new Map<number, number>();
  periods.forEach((bars, k) => {
    const letter = String.fromCharCode(65 + (k % 26));
    const hi = roundTo(Math.max(...bars.map((b) => b.h)), step);
    const lo = roundTo(Math.min(...bars.map((b) => b.l)), step);
    const levels = Math.round((hi - lo) / step) + 1;
    for (let j = 0; j < levels; j++) {
      const key = Number((lo + j * step).toFixed(6));
      letters.set(key, (letters.get(key) ?? '') + letter);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  });
  const prof = profileFromMap(counts, share);
  const ib = periods.slice(0, 2).flat();
  return {
    rows: prof.rows.map((r) => ({ price: r.price, letters: letters.get(r.price) ?? '' })),
    poc: prof.poc,
    vah: prof.vah,
    val: prof.val,
    ibHigh: Math.max(...ib.map((b) => b.h)),
    ibLow: Math.min(...ib.map((b) => b.l)),
  };
}

/** Cumulative volume delta: running total of volume at the ask minus volume at the bid. */
export function cumulativeDelta(bars: Bar[]): number[] {
  let cum = 0;
  return bars.map((b) => {
    const ask = b.askVol ?? b.v / 2;
    cum += ask - (b.v - ask);
    return cum;
  });
}

/** Swing highs and lows: bars whose high (low) is above (below) the k bars on each side. */
export function swings(bars: Bar[], k = 3): { highs: number[]; lows: number[] } {
  const highs: number[] = [];
  const lows: number[] = [];
  for (let i = k; i < bars.length - k; i++) {
    let isHigh = true;
    let isLow = true;
    for (let j = i - k; j <= i + k; j++) {
      if (j === i) continue;
      if (bars[j]!.h >= bars[i]!.h) isHigh = false;
      if (bars[j]!.l <= bars[i]!.l) isLow = false;
    }
    if (isHigh) highs.push(i);
    if (isLow) lows.push(i);
  }
  return { highs, lows };
}

export const FIB_RATIOS = [0.236, 0.382, 0.5, 0.618, 0.786] as const;

/** Retracement levels of a move from `from` to `to` (an up move retraces downward, and vice versa). */
export function fibRetracements(from: number, to: number): { ratio: number; price: number }[] {
  return FIB_RATIOS.map((ratio) => ({ ratio, price: to - (to - from) * ratio }));
}
