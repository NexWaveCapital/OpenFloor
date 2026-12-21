/**
 * Simulated price data for lesson charts. Every series comes from a fixed seed and a written
 * "script" of the path the price should follow, so a chart is identical on every build and
 * shows exactly the behaviour a lesson describes. Nothing here is real market data.
 */

export interface Bar {
  /** Open, high, low and close prices. */
  o: number;
  h: number;
  l: number;
  c: number;
  /** Volume in contracts or shares. */
  v: number;
  /** Optional x-axis label, such as a time of day. */
  label?: string;
  /** Volume traded at the ask (buyers lifting offers); the rest traded at the bid. */
  askVol?: number;
}

/** Small, fast deterministic random number generator (mulberry32). */
export function rng(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Approximately normal noise with mean 0 and standard deviation 1 (sum of uniforms). */
function gauss(rand: () => number): number {
  let s = 0;
  for (let i = 0; i < 6; i++) s += rand();
  return (s - 3) / Math.SQRT1_2;
}

export interface PathSpec {
  seed: number;
  /** Number of bars. */
  bars: number;
  /** Waypoints as [bar index, close]. Closes are interpolated between them. Must start at 0. */
  path: [number, number][];
  /** Typical size of the random part of each close, in price units. */
  noise: number;
  /** Typical wick beyond the body, in price units. */
  wick: number;
  /** Price increment; every price is rounded to it. */
  tick?: number;
  /** Baseline volume per bar. */
  volume: number;
  /** Volume multipliers over bar ranges: [from, to, multiplier], inclusive. */
  volumeBoosts?: [number, number, number][];
  /** Bars that open with a gap away from the previous bar's range. */
  gaps?: number[];
  /** Labels for the x axis, by bar index. */
  labels?: (i: number) => string | undefined;
  /** Bars where a buyer (> 0.5) or seller (< 0.5) dominates the traded volume: [from, to, share at ask]. */
  aggression?: [number, number, number][];
  /** Hand-set values for particular bars, applied after simulation (for a teaching shape). */
  overrides?: Record<number, Partial<Pick<Bar, 'o' | 'h' | 'l' | 'c' | 'v'>>>;
}

function interp(path: [number, number][], i: number): number {
  for (let k = 1; k < path.length; k++) {
    const [x0, y0] = path[k - 1]!;
    const [x1, y1] = path[k]!;
    if (i <= x1) return y0 + ((y1 - y0) * (i - x0)) / (x1 - x0 || 1);
  }
  return path[path.length - 1]![1];
}

export function roundTo(n: number, tick: number): number {
  return Math.round(n / tick) * tick;
}

/** Builds open-high-low-close-volume bars that follow the scripted path. */
export function simulateBars(spec: PathSpec): Bar[] {
  const rand = rng(spec.seed);
  const tick = spec.tick ?? 0.01;
  const r = (n: number) => Number(roundTo(n, tick).toFixed(6));
  const gaps = new Set(spec.gaps ?? []);
  const bars: Bar[] = [];
  for (let i = 0; i < spec.bars; i++) {
    const target = interp(spec.path, i);
    const prev = bars[i - 1];
    const c = r(target + gauss(rand) * spec.noise * 0.6);
    let o = prev ? r(prev.c + gauss(rand) * spec.noise * 0.15) : r(target - gauss(rand) * spec.noise * 0.3);
    if (prev && gaps.has(i)) o = r(interp(spec.path, i - 0.35));
    let h = r(Math.max(o, c) + spec.wick * (0.15 + rand() * 0.85));
    let l = r(Math.min(o, c) - spec.wick * (0.15 + rand() * 0.85));
    if (prev && gaps.has(i)) {
      if (o > prev.h) l = Math.max(l, r(prev.h + tick * Math.max(1, Math.round(spec.wick / tick / 3))));
      else if (o < prev.l) h = Math.min(h, r(prev.l - tick * Math.max(1, Math.round(spec.wick / tick / 3))));
      l = Math.min(l, o, c);
      h = Math.max(h, o, c);
    }
    let mult = 1;
    for (const [from, to, m] of spec.volumeBoosts ?? []) if (i >= from && i <= to) mult *= m;
    const size = Math.abs(c - o) / Math.max(spec.noise, tick);
    const v = Math.round(spec.volume * (0.7 + rand() * 0.6) * (1 + 0.25 * Math.min(size, 3)) * mult);
    let share = c > o ? 0.56 : c < o ? 0.44 : 0.5;
    for (const [from, to, s] of spec.aggression ?? []) if (i >= from && i <= to) share = s;
    const askVol = Math.round(v * Math.min(0.95, Math.max(0.05, share + (rand() - 0.5) * 0.08)));
    const label = spec.labels?.(i);
    const bar: Bar = { o, h, l, c, v, askVol, ...(label ? { label } : {}) };
    const fix = spec.overrides?.[i];
    if (fix) {
      Object.assign(bar, fix);
      // An override that moves the open or close widens the range unless it sets the high or low itself.
      if (fix.l == null) bar.l = Math.min(bar.l, bar.o, bar.c);
      if (fix.h == null) bar.h = Math.max(bar.h, bar.o, bar.c);
      if (bar.l > Math.min(bar.o, bar.c) || bar.h < Math.max(bar.o, bar.c)) {
        throw new Error(`Override for bar ${i} leaves the open or close outside the high-low range`);
      }
      if (fix.v != null) bar.askVol = Math.round(fix.v * (bar.c >= bar.o ? 0.56 : 0.44));
    }
    bars.push(bar);
  }
  return bars;
}

/** Clock labels for intraday bars: start time in minutes after midnight, bar length in minutes. */
export function clockLabels(startMinutes: number, barMinutes: number, every = 1): (i: number) => string | undefined {
  return (i) => {
    if (i % every !== 0) return undefined;
    const m = startMinutes + i * barMinutes;
    const hh = Math.floor(m / 60) % 24;
    const mm = m % 60;
    return `${hh}:${String(mm).padStart(2, '0')}`;
  };
}

/**
 * Combine every `size` bars into one higher-timeframe bar (for example five daily bars into a
 * week): first open, highest high, lowest low, last close and summed volume. A short final group
 * is kept, as a week in progress would be.
 */
export function groupBars(bars: Bar[], size: number, label?: (k: number) => string | undefined): Bar[] {
  if (!Number.isInteger(size) || size < 1) throw new Error(`groupBars: size must be a positive integer, got ${size}`);
  const out: Bar[] = [];
  for (let i = 0; i < bars.length; i += size) {
    const g = bars.slice(i, i + size);
    const k = out.length;
    const bar: Bar = {
      o: g[0]!.o,
      h: Math.max(...g.map((b) => b.h)),
      l: Math.min(...g.map((b) => b.l)),
      c: g[g.length - 1]!.c,
      v: g.reduce((s, b) => s + b.v, 0),
    };
    if (g.every((b) => b.askVol != null)) bar.askVol = g.reduce((s, b) => s + (b.askVol ?? 0), 0);
    const text = label?.(k);
    if (text) bar.label = text;
    out.push(bar);
  }
  return out;
}
