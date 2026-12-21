/**
 * Order-book and order-flow arithmetic for the futures lessons: the best bid and offer, depth,
 * what a market order does as it walks the book, aggregating trades into bid and ask volume at each
 * price, footprint bars with delta and imbalances, and cumulative delta. All inputs are simulated
 * teaching data from src/data/orderflow.ts; nothing here touches a real market.
 */

/** Which side started a trade: a buyer lifting the offer ('buy') or a seller hitting the bid ('sell'). */
export type Aggressor = 'buy' | 'sell';

export interface Trade {
  /** Seconds after midnight, exchange-local clock (Eastern time in these lessons). */
  time: number;
  price: number;
  size: number;
  side: Aggressor;
}

/** One price row of an order book. Resting buy orders are bids; resting sell orders are asks (offers). */
export interface BookLevel {
  price: number;
  bid?: number;
  ask?: number;
}

const EPS = 1e-9;

/** Sort a book from the highest price to the lowest, as a DOM ladder shows it. */
export function sortBook(levels: BookLevel[]): BookLevel[] {
  return [...levels].sort((a, b) => b.price - a.price);
}

export function bestBid(levels: BookLevel[]): number {
  const bids = levels.filter((l) => (l.bid ?? 0) > 0).map((l) => l.price);
  if (!bids.length) throw new Error('The book has no bids');
  return Math.max(...bids);
}

export function bestAsk(levels: BookLevel[]): number {
  const asks = levels.filter((l) => (l.ask ?? 0) > 0).map((l) => l.price);
  if (!asks.length) throw new Error('The book has no offers');
  return Math.min(...asks);
}

/** The spread in ticks. Throws if the book is crossed (best bid at or above best ask). */
export function spreadTicks(levels: BookLevel[], tick: number): number {
  const s = (bestAsk(levels) - bestBid(levels)) / tick;
  if (s < 1 - EPS) throw new Error('The book is crossed');
  return Math.round(s);
}

/** Total resting size on one side, over the best `n` price levels of that side. */
export function depth(levels: BookLevel[], side: 'bid' | 'ask', n = Infinity): number {
  const rows = levels
    .filter((l) => (l[side] ?? 0) > 0)
    .sort((a, b) => (side === 'bid' ? b.price - a.price : a.price - b.price))
    .slice(0, n);
  return rows.reduce((s, l) => s + (l[side] ?? 0), 0);
}

export interface Fill {
  price: number;
  size: number;
}

/**
 * What a market order of `qty` contracts would do against a resting book, ignoring any orders that
 * arrive meanwhile: a buy takes offers from the lowest price up, a sell takes bids from the highest
 * price down. Returns the fills, the average and worst prices and anything left unfilled.
 */
export function walkBook(levels: BookLevel[], side: Aggressor, qty: number): { fills: Fill[]; filled: number; avgPrice: number; worstPrice: number; unfilled: number } {
  if (!(qty > 0)) throw new Error('Order size must be positive');
  const key = side === 'buy' ? 'ask' : 'bid';
  const rows = levels
    .filter((l) => (l[key] ?? 0) > 0)
    .sort((a, b) => (side === 'buy' ? a.price - b.price : b.price - a.price));
  const fills: Fill[] = [];
  let left = qty;
  for (const r of rows) {
    if (left <= 0) break;
    const take = Math.min(left, r[key]!);
    fills.push({ price: r.price, size: take });
    left -= take;
  }
  const filled = qty - left;
  const notional = fills.reduce((s, f) => s + f.price * f.size, 0);
  return {
    fills,
    filled,
    avgPrice: filled ? notional / filled : NaN,
    worstPrice: fills.length ? fills[fills.length - 1]!.price : NaN,
    unfilled: left,
  };
}

/** Volume traded at one price, split by aggressor: `bid` is selling into bids, `ask` is buying from offers. */
export interface PriceVolume {
  price: number;
  bid: number;
  ask: number;
}

/** Aggregate trades into bid and ask volume per price, highest price first. */
export function volumeAtPrice(trades: Trade[]): PriceVolume[] {
  const map = new Map<number, PriceVolume>();
  for (const t of trades) {
    const row = map.get(t.price) ?? { price: t.price, bid: 0, ask: 0 };
    if (t.side === 'buy') row.ask += t.size;
    else row.bid += t.size;
    map.set(t.price, row);
  }
  return [...map.values()].sort((a, b) => b.price - a.price);
}

export interface FootprintBar {
  label: string;
  o: number;
  h: number;
  l: number;
  c: number;
  /** Rows from the bar's high to its low, one per tick. Prices with no trades have zero volume. */
  cells: PriceVolume[];
  volume: number;
  /** Ask volume minus bid volume. */
  delta: number;
  /** Price with the most total volume in the bar (the higher one if tied). */
  poc: number;
}

/** Build a footprint bar from rows of [price, bid volume, ask volume] plus its open and close. */
export function footprintBar(label: string, open: number, close: number, rows: [number, number, number][], tick: number): FootprintBar {
  if (!rows.length) throw new Error(`${label}: a footprint bar needs at least one price row`);
  const key = (p: number) => Math.round(p / tick);
  const byTick = new Map(rows.map(([p, b, a]) => [key(p), { price: p, bid: b, ask: a }]));
  if (byTick.size !== rows.length) throw new Error(`${label}: duplicate price rows`);
  for (const [p, b, a] of rows) {
    if (Math.abs(key(p) * tick - p) > EPS) throw new Error(`${label}: ${p} is not a multiple of the tick`);
    if (b < 0 || a < 0) throw new Error(`${label}: negative volume at ${p}`);
  }
  const prices = rows.map((r) => r[0]);
  const h = Math.max(...prices);
  const l = Math.min(...prices);
  if (open > h + EPS || open < l - EPS || close > h + EPS || close < l - EPS) throw new Error(`${label}: open and close must lie within the traded rows`);
  const cells: PriceVolume[] = [];
  for (let k = key(h); k >= key(l); k--) cells.push(byTick.get(k) ?? { price: Number((k * tick).toFixed(8)), bid: 0, ask: 0 });
  const volume = cells.reduce((s, c) => s + c.bid + c.ask, 0);
  const delta = cells.reduce((s, c) => s + c.ask - c.bid, 0);
  let poc = cells[0]!;
  for (const c of cells) if (c.bid + c.ask > poc.bid + poc.ask) poc = c;
  return { label, o: open, h, l, c: close, cells, volume, delta, poc: poc.price };
}

/** A footprint bar from a list of trades (all assumed to belong to one bar). */
export function footprintFromTrades(label: string, trades: Trade[], tick: number): FootprintBar {
  if (!trades.length) throw new Error(`${label}: no trades`);
  const rows = volumeAtPrice(trades).map((r) => [r.price, r.bid, r.ask] as [number, number, number]);
  return footprintBar(label, trades[0]!.price, trades[trades.length - 1]!.price, rows, tick);
}

export interface Imbalance {
  price: number;
  side: Aggressor;
  /** Size on the strong side divided by the diagonal size on the weak side (Infinity if that was 0). */
  ratio: number;
}

/**
 * Diagonal imbalances, as most footprint tools define them. A buy imbalance at price p: buying at p
 * (ask volume) is at least `ratio` times the selling one tick lower (bid volume at p − tick). A sell
 * imbalance at p: selling at p is at least `ratio` times the buying one tick higher. Rows on the edge
 * of the bar have no diagonal neighbour and are skipped. `min` ignores tiny cells.
 */
export function imbalances(bar: FootprintBar, tick: number, ratio = 3, min = 1): Imbalance[] {
  const at = new Map(bar.cells.map((c) => [Math.round(c.price / tick), c]));
  const out: Imbalance[] = [];
  for (const c of bar.cells) {
    const k = Math.round(c.price / tick);
    const below = at.get(k - 1);
    const above = at.get(k + 1);
    if (below && c.ask >= min) {
      const r = below.bid === 0 ? Infinity : c.ask / below.bid;
      if (r >= ratio) out.push({ price: c.price, side: 'buy', ratio: r });
    }
    if (above && c.bid >= min) {
      const r = above.ask === 0 ? Infinity : c.bid / above.ask;
      if (r >= ratio) out.push({ price: c.price, side: 'sell', ratio: r });
    }
  }
  return out;
}

/** Runs of at least `n` imbalances of the same side on consecutive prices ("stacked" imbalances). */
export function stackedImbalances(list: Imbalance[], tick: number, n = 3): { side: Aggressor; from: number; to: number }[] {
  const out: { side: Aggressor; from: number; to: number }[] = [];
  for (const side of ['buy', 'sell'] as const) {
    const ks = list.filter((x) => x.side === side).map((x) => Math.round(x.price / tick)).sort((a, b) => a - b);
    let start = 0;
    for (let i = 1; i <= ks.length; i++) {
      if (i === ks.length || ks[i] !== ks[i - 1]! + 1) {
        if (i - start >= n) out.push({ side, from: ks[start]! * tick, to: ks[i - 1]! * tick });
        start = i;
      }
    }
  }
  return out;
}

/** Running total of delta across bars. */
export function cumulative(values: number[]): number[] {
  let s = 0;
  return values.map((v) => (s += v));
}

/** "HH:MM:SS" for a time in seconds after midnight. */
export function clock(seconds: number): string {
  const s = Math.round(seconds);
  const hh = Math.floor(s / 3600) % 24;
  const mm = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return `${hh}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

/** Parse "HH:MM:SS" into seconds after midnight. */
export function seconds(hms: string): number {
  const [h, m, s] = hms.split(':').map(Number);
  if ([h, m, s].some((x) => x == null || Number.isNaN(x))) throw new Error(`Bad time "${hms}"`);
  return h! * 3600 + m! * 60 + s!;
}
