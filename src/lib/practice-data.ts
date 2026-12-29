/**
 * Building blocks for the downloadable practice data: invented trading dates, open-high-low prices
 * around a series of simulated closes, five-minute sessions, CSV text and a small ZIP writer.
 * Everything is seeded, so a file is the same on every build.
 */
import { crc32, deflateRawSync } from 'node:zlib';
import { normal, TRADING_DAYS } from './backtest';
import { rng, roundTo } from './marketdata';

export type Cell = string | number | null;

/** The files start on a Monday in 2101, so that nobody can mistake a row for a real trading day. */
export const FIRST_DAY = '2101-01-03';

const iso = (d: Date) => d.toISOString().slice(0, 10);

/** Consecutive weekdays. There are no holidays in the simulated markets. */
export function weekdays(count: number, first = FIRST_DAY): string[] {
  const d = new Date(`${first}T00:00:00Z`);
  const out: string[] = [];
  while (out.length < count) {
    if (d.getUTCDay() % 6 !== 0) out.push(iso(d));
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return out;
}

/** The last calendar day of consecutive months, starting with December 2100. */
export function monthEnds(count: number): string[] {
  return Array.from({ length: count }, (_, m) => iso(new Date(Date.UTC(2101, m, 0))));
}

export interface PriceBar {
  o: number;
  h: number;
  l: number;
  c: number;
  v: number;
}

/**
 * High and low of a random path between two log prices, each drawn from the exact distribution of
 * the extreme of a Brownian bridge.
 */
function extremes(from: number, to: number, sd: number, rand: () => number): { high: number; low: number } {
  const reach = () => Math.sqrt((to - from) ** 2 - 2 * sd * sd * Math.log(1 - rand()));
  return { high: (from + to + reach()) / 2, low: (from + to - reach()) / 2 };
}

/** Share of a day's movement (variance) that happens overnight, before the open. */
const OVERNIGHT = 0.25;

/**
 * Adds an open, a high, a low and a volume to daily closes without changing the closes. The open lies
 * part of the way from the last close to the next one, plus chance, so it holds no hint about later days.
 */
export function dailyBars(closes: number[], { vol, seed, volume }: { vol: number; seed: number; volume: number }): PriceBar[] {
  const rand = rng(seed);
  const daily = vol / Math.sqrt(TRADING_DAYS);
  return closes.map((c, i) => {
    const before = closes[i - 1] ?? c;
    const move = Math.log(c / before);
    const o = before * Math.exp(OVERNIGHT * move + daily * Math.sqrt(OVERNIGHT * (1 - OVERNIGHT)) * normal(rand));
    const { high, low } = extremes(Math.log(o), Math.log(c), daily * Math.sqrt(1 - OVERNIGHT), rand);
    const v = volume * Math.exp(0.25 * normal(rand)) * (0.8 + 0.25 * (Math.abs(move) / daily));
    return { o, h: Math.exp(high), l: Math.exp(low), c, v: Math.round(v / 100) * 100 };
  });
}

/* ---- Five-minute bars of an index future ---- */

/** A regular session has 78 five-minute bars, from 9:30 to 16:00. */
export const SESSION_BARS = 78;

export interface SessionSpec {
  seed: number;
  sessions: number;
  start: number;
  tick: number;
  /** Typical move from open to close, as a fraction of the price. */
  dailyVol: number;
  /** Share of days that drift one way from open to close. */
  trendDays: number;
  /** Size of that drift, as a multiple of dailyVol. */
  drift: number;
  /** Contracts traded in an average session. */
  volume: number;
}

/** Movement and volume are larger near the open and the close than at midday. Averages one. */
const busy = Array.from({ length: SESSION_BARS }, (_, i) => 0.7 + 1.1 * Math.exp(-i / 8) + 0.6 * Math.exp(-(SESSION_BARS - 1 - i) / 6));
const busyMean = busy.reduce((s, x) => s + x, 0) / SESSION_BARS;

export function futuresSessions(spec: SessionSpec): PriceBar[][] {
  const rand = rng(spec.seed);
  const snap = (x: number) => roundTo(x, spec.tick);
  let price = spec.start;
  return Array.from({ length: spec.sessions }, (_, s) => {
    if (s) price *= Math.exp(0.4 * spec.dailyVol * normal(rand));
    const trend = rand() < spec.trendDays ? (rand() < 0.5 ? 1 : -1) : 0;
    const size = Math.exp(0.25 * normal(rand));
    return busy.map((b) => {
      const sd = (spec.dailyVol * size * Math.sqrt(b / busyMean)) / Math.sqrt(SESSION_BARS);
      const from = Math.log(price);
      const to = from + (trend * spec.drift * spec.dailyVol) / SESSION_BARS + sd * normal(rand);
      const { high, low } = extremes(from, to, sd, rand);
      const bar = { o: snap(price), h: snap(Math.exp(high)), l: snap(Math.exp(low)), c: snap(Math.exp(to)), v: Math.round(((spec.volume * b) / busyMean / SESSION_BARS) * size * Math.exp(0.2 * normal(rand))) };
      price = bar.c;
      return bar;
    });
  });
}

/** Clock time at the start of a five-minute bar, for example 09:30. */
export function clock(bar: number): string {
  const m = 570 + bar * 5;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

/* ---- Files ---- */

/** Plain CSV: one header row, no quotes, no thousands separators. An empty cell means "no value". */
export function toCsv(header: string[], rows: Cell[][]): string {
  const line = (cells: Cell[]) => {
    const text = cells.map((c) => (c == null ? '' : String(c)));
    if (text.some((t) => /[",\r\n]/.test(t))) throw new Error(`Practice data must not need quotes: ${text.join(' | ')}`);
    return text.join(',');
  };
  return `${[header, ...rows].map(line).join('\r\n')}\r\n`;
}

export type Row = Record<string, string>;

/** Reads a file made by toCsv back into rows, as a reader's own program would. */
export function readCsv(text: string): Row[] {
  const [head, ...lines] = text.trim().split(/\r?\n/);
  const names = head!.split(',');
  return lines.map((l) => {
    const cells = l.split(',');
    if (cells.length !== names.length) throw new Error(`Expected ${names.length} cells, got ${cells.length}`);
    return Object.fromEntries(names.map((n, i) => [n, cells[i]!]));
  });
}

/**
 * A ZIP archive as bytes. Written here because the format is short and the site avoids adding a
 * dependency for one file. The time stamp is fixed so that the same content gives the same archive.
 */
export function zip(files: { name: string; text: string }[]): Uint8Array<ArrayBuffer> {
  // 2026-12-29 00:00 in the format of MS-DOS, which ZIP uses.
  const date = ((2026 - 1980) << 9) | (12 << 5) | 29;
  const parts: Buffer[] = [];
  const index: Buffer[] = [];
  let offset = 0;
  for (const { name, text } of files) {
    const raw = Buffer.from(text, 'utf8');
    const packed = deflateRawSync(raw, { level: 9 });
    const label = Buffer.from(name, 'utf8');
    // The fields that the header in front of a file and its entry in the index have in common.
    const common = Buffer.alloc(26);
    common.writeUInt16LE(20, 0); // version needed
    common.writeUInt16LE(0x0800, 2); // names are UTF-8
    common.writeUInt16LE(8, 4); // deflate
    common.writeUInt16LE(date, 8);
    common.writeUInt32LE(crc32(raw), 10);
    common.writeUInt32LE(packed.length, 14);
    common.writeUInt32LE(raw.length, 18);
    common.writeUInt16LE(label.length, 22);
    parts.push(Buffer.from([0x50, 0x4b, 3, 4]), common, label, packed);
    const rest = Buffer.alloc(14);
    rest.writeUInt32LE(offset, 10);
    index.push(Buffer.from([0x50, 0x4b, 1, 2, 20, 0]), common, rest, label);
    offset += 30 + label.length + packed.length;
  }
  const directory = Buffer.concat(index);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(directory.length, 12);
  end.writeUInt32LE(offset, 16);
  return Uint8Array.from(Buffer.concat([...parts, directory, end]));
}
