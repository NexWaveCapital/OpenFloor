/**
 * Simulated footprints, a trade tape and an order book for the advanced futures lessons. Same
 * hypothetical index future as src/data/orderflow.ts, with a 0.25-point tick. All sizes and times
 * are invented for teaching.
 */
import { footprintBar, seconds, walkBook, type BookLevel, type FootprintBar, type Trade } from '../lib/orderflow';
import { rng } from '../lib/marketdata';

const TICK = 0.25;

export const FUTURES_BOOKS: Record<string, { title: string; levels: BookLevel[]; volume?: Record<number, number>; last?: number }> = {
  /** Regular hours with one bid far larger than its neighbours, a few ticks below the market. */
  'large-bid': {
    title: 'A large bid below the market',
    levels: [
      { price: 5992.0, ask: 356 },
      { price: 5991.75, ask: 311 },
      { price: 5991.5, ask: 402 },
      { price: 5991.25, ask: 287 },
      { price: 5991.0, ask: 264 },
      { price: 5990.75, bid: 241 },
      { price: 5990.5, bid: 318 },
      { price: 5990.25, bid: 295 },
      { price: 5990.0, bid: 1850 },
      { price: 5989.75, bid: 334 },
      { price: 5989.5, bid: 289 },
    ],
    last: 5991.0,
  },
};

const tape = (rows: [string, number, number, 'buy' | 'sell'][]): Trade[] => rows.map(([t, price, size, side]) => ({ time: seconds(t), price, size, side }));

export const FUTURES_TAPES: Record<string, Trade[]> = {
  /** Sellers keep hitting a bid at 5,990.00 that shows 60 contracts and never runs out. */
  iceberg: tape([
    ['14:03:20', 5990.0, 42, 'sell'],
    ['14:03:20', 5990.0, 25, 'sell'],
    ['14:03:21', 5990.0, 60, 'sell'],
    ['14:03:22', 5990.25, 8, 'buy'],
    ['14:03:22', 5990.0, 75, 'sell'],
    ['14:03:23', 5990.0, 38, 'sell'],
    ['14:03:24', 5990.0, 110, 'sell'],
    ['14:03:24', 5990.0, 14, 'sell'],
    ['14:03:25', 5990.25, 5, 'buy'],
    ['14:03:26', 5990.0, 96, 'sell'],
    ['14:03:27', 5990.0, 52, 'sell'],
    ['14:03:28', 5990.0, 18, 'sell'],
    ['14:03:29', 5990.25, 64, 'buy'],
    ['14:03:30', 5990.25, 90, 'buy'],
  ]),
};

/** Rows are [price, volume at the bid (sellers), volume at the ask (buyers)]. */
export const FUTURES_FOOTPRINTS: Record<string, FootprintBar[]> = {
  /** Heavy selling meets a passive buyer at 5,990.00 for two minutes, then price turns up. */
  absorption: [
    footprintBar('14:02', 5992.0, 5990.25, [
      [5992.25, 31, 18],
      [5992.0, 96, 52],
      [5991.75, 142, 66],
      [5991.5, 171, 58],
      [5991.25, 188, 71],
      [5991.0, 205, 64],
      [5990.75, 219, 77],
      [5990.5, 236, 83],
      [5990.25, 142, 40],
    ], TICK),
    footprintBar('14:03', 5990.25, 5990.25, [
      [5990.75, 48, 62],
      [5990.5, 133, 118],
      [5990.25, 402, 175],
      [5990.0, 886, 12],
    ], TICK),
    footprintBar('14:04', 5990.25, 5990.5, [
      [5990.75, 57, 84],
      [5990.5, 121, 163],
      [5990.25, 318, 207],
      [5990.0, 1042, 21],
    ], TICK),
    footprintBar('14:05', 5990.5, 5991.25, [
      [5991.5, 12, 41],
      [5991.25, 44, 136],
      [5991.0, 63, 188],
      [5990.75, 85, 201],
      [5990.5, 97, 174],
      [5990.25, 126, 92],
      [5990.0, 154, 9],
    ], TICK),
    footprintBar('14:06', 5991.25, 5992.5, [
      [5992.75, 14, 37],
      [5992.5, 42, 151],
      [5992.25, 55, 204],
      [5992.0, 61, 226],
      [5991.75, 70, 198],
      [5991.5, 74, 167],
      [5991.25, 66, 88],
      [5991.0, 23, 19],
    ], TICK),
  ],
  /** The same start at 5,995.00, but the buyer runs out and price breaks. */
  'absorption-fails': [
    footprintBar('10:41', 5995.75, 5995.25, [
      [5996.0, 52, 38],
      [5995.75, 121, 74],
      [5995.5, 186, 97],
      [5995.25, 244, 132],
      [5995.0, 640, 15],
    ], TICK),
    footprintBar('10:42', 5995.25, 5995.0, [
      [5995.75, 33, 46],
      [5995.5, 104, 121],
      [5995.25, 291, 148],
      [5995.0, 905, 34],
    ], TICK),
    footprintBar('10:43', 5995.0, 5993.5, [
      [5995.25, 87, 41],
      [5995.0, 388, 62],
      [5994.75, 412, 55],
      [5994.5, 356, 49],
      [5994.25, 331, 43],
      [5994.0, 298, 57],
      [5993.75, 264, 61],
      [5993.5, 173, 28],
    ], TICK),
    footprintBar('10:44', 5993.5, 5993.0, [
      [5994.0, 35, 52],
      [5993.75, 98, 87],
      [5993.5, 163, 94],
      [5993.25, 207, 79],
      [5993.0, 184, 46],
      [5992.75, 77, 20],
    ], TICK),
  ],
  /** Buying that dries up near a high: each minute trades less, and the top prices barely trade. */
  exhaustion: [
    footprintBar('13:21', 6016.0, 6017.25, [
      [6017.5, 22, 84],
      [6017.25, 71, 246],
      [6017.0, 88, 291],
      [6016.75, 95, 274],
      [6016.5, 102, 238],
      [6016.25, 117, 183],
      [6016.0, 90, 96],
    ], TICK),
    footprintBar('13:22', 6017.25, 6018.0, [
      [6018.25, 11, 38],
      [6018.0, 48, 122],
      [6017.75, 66, 147],
      [6017.5, 79, 131],
      [6017.25, 83, 104],
      [6017.0, 41, 27],
    ], TICK),
    footprintBar('13:23', 6018.0, 6018.25, [
      [6018.75, 0, 7],
      [6018.5, 14, 29],
      [6018.25, 37, 61],
      [6018.0, 58, 66],
      [6017.75, 32, 24],
    ], TICK),
    footprintBar('13:24', 6018.25, 6017.0, [
      [6018.5, 26, 9],
      [6018.25, 84, 31],
      [6018.0, 129, 44],
      [6017.75, 153, 52],
      [6017.5, 161, 57],
      [6017.25, 148, 63],
      [6017.0, 72, 35],
    ], TICK),
  ],
  /** A breakout minute with stacked buy imbalances, then a pullback that holds at them. */
  stacked: [
    footprintBar('10:51', 6003.5, 6003.75, [
      [6004.0, 61, 58],
      [6003.75, 112, 124],
      [6003.5, 143, 131],
      [6003.25, 95, 102],
      [6003.0, 44, 21],
    ], TICK),
    footprintBar('10:52', 6003.75, 6005.5, [
      [6005.75, 17, 52],
      [6005.5, 58, 164],
      [6005.25, 63, 219],
      [6005.0, 51, 247],
      [6004.75, 49, 262],
      [6004.5, 66, 231],
      [6004.25, 72, 188],
      [6004.0, 81, 97],
      [6003.75, 45, 18],
    ], TICK),
    footprintBar('10:53', 6005.5, 6004.75, [
      [6005.75, 38, 21],
      [6005.5, 92, 64],
      [6005.25, 118, 71],
      [6005.0, 134, 83],
      [6004.75, 127, 108],
      [6004.5, 89, 121],
      [6004.25, 31, 12],
    ], TICK),
    footprintBar('10:54', 6004.75, 6006.25, [
      [6006.5, 21, 43],
      [6006.25, 47, 158],
      [6006.0, 60, 181],
      [6005.75, 64, 193],
      [6005.5, 71, 176],
      [6005.25, 78, 149],
      [6005.0, 83, 117],
      [6004.75, 52, 40],
    ], TICK),
  ],
};

/** Order sizes plotted in the liquidity lesson; the overnight book shows only 272 contracts on the offer. */
export const FUTURES_BOOK_SIZES = {
  overnight: [1, 10, 31, 50, 75, 100, 125, 150, 175, 200, 225, 250, 272],
  rth: [1, 100, 231, 300, 400, 500, 600, 700, 800, 900, 1000],
} as const;

/** Average cost of a market buy order against a book, in ticks above the best offer. */
export function slippageTicks(levels: BookLevel[], quantity: number): number {
  const best = walkBook(levels, 'buy', 1).avgPrice;
  const w = walkBook(levels, 'buy', quantity);
  if (w.unfilled) throw new Error('The order is larger than the book shown');
  return (w.avgPrice - best) / TICK;
}

/**
 * How often 3-to-1 diagonal imbalances appear when nobody has an edge. Each price trades `trades`
 * times, each trade is 1 to 20 contracts, and a fair coin decides whether a buyer or a seller
 * started it. Returns the share of comparisons that qualify, and the share of eight-row bars that
 * contain three in a row on one side.
 */
export function chanceImbalances(trades: number, { bars = 20_000, rows = 8, ratio = 3, seed = 7 } = {}): { rate: number; stacked: number } {
  const rand = rng(seed);
  let hits = 0;
  let stackedBars = 0;
  for (let b = 0; b < bars; b++) {
    const bid: number[] = [];
    const ask: number[] = [];
    for (let r = 0; r < rows; r++) {
      let x = 0;
      let y = 0;
      for (let k = 0; k < trades; k++) {
        const size = 1 + Math.floor(rand() * 20);
        if (rand() < 0.5) x += size;
        else y += size;
      }
      bid.push(x);
      ask.push(y);
    }
    const buy: boolean[] = [];
    const sell: boolean[] = [];
    // Row 0 is the lowest price. Compare buying at a price with selling one tick lower.
    for (let r = 1; r < rows; r++) {
      buy.push(ask[r]! >= ratio * bid[r - 1]! && ask[r]! > 0);
      sell.push(bid[r - 1]! >= ratio * ask[r]! && bid[r - 1]! > 0);
    }
    hits += buy.filter(Boolean).length + sell.filter(Boolean).length;
    const run = (xs: boolean[]) => xs.some((_, i) => i >= 2 && xs[i] && xs[i - 1] && xs[i - 2]);
    if (run(buy) || run(sell)) stackedBars++;
  }
  return { rate: hits / (bars * (rows - 1)), stacked: stackedBars / bars };
}
