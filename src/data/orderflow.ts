/**
 * Simulated order books, trade tapes and footprint bars for the futures lessons. The instrument is
 * a hypothetical equity index future quoted in index points with a 0.25-point tick, like the E-mini
 * S&P 500 ($12.50 a tick) and Micro E-mini ($1.25 a tick). Every size and time is invented for
 * teaching. Lessons quote numbers computed from these with src/lib/orderflow.ts.
 */
import { footprintBar, seconds, type BookLevel, type FootprintBar, type Trade } from '../lib/orderflow';
import { FUTURES_BOOKS, FUTURES_FOOTPRINTS, FUTURES_TAPES } from './orderflow-futures';

export const TICK = 0.25;
export const TICK_VALUE = { emini: 12.5, micro: 1.25 } as const;

/** Ladder rows: [price, bid size, ask size]; 0 means no resting orders on that side. */
const book = (rows: [number, number, number][]): BookLevel[] =>
  rows.map(([price, bid, ask]) => ({ price, ...(bid ? { bid } : {}), ...(ask ? { ask } : {}) }));

export const BOOKS: Record<string, { title: string; levels: BookLevel[]; volume?: Record<number, number>; last?: number }> = {
  /** A busy regular-hours book: hundreds of contracts at each price. */
  rth: {
    title: 'Regular trading hours',
    levels: book([
      [6001.75, 0, 410],
      [6001.5, 0, 365],
      [6001.25, 0, 298],
      [6001.0, 0, 342],
      [6000.75, 0, 276],
      [6000.5, 0, 231],
      [6000.25, 248, 0],
      [6000.0, 512, 0],
      [5999.75, 301, 0],
      [5999.5, 334, 0],
      [5999.25, 287, 0],
      [5999.0, 395, 0],
    ]),
    // Contracts traded at each price so far in the session (the DOM's volume column).
    volume: {
      6001.75: 8412,
      6001.5: 10233,
      6001.25: 12960,
      6001.0: 15874,
      6000.75: 14105,
      6000.5: 13388,
      6000.25: 11047,
      6000.0: 16520,
      5999.75: 9876,
      5999.5: 8334,
      5999.25: 7102,
      5999.0: 6215,
    },
    last: 6000.5,
  },
  /** The same prices overnight: far fewer contracts resting at each level. */
  overnight: {
    title: 'Overnight session',
    levels: book([
      [6001.75, 0, 60],
      [6001.5, 0, 47],
      [6001.25, 0, 52],
      [6001.0, 0, 38],
      [6000.75, 0, 44],
      [6000.5, 0, 31],
      [6000.25, 27, 0],
      [6000.0, 58, 0],
      [5999.75, 35, 0],
      [5999.5, 41, 0],
      [5999.25, 39, 0],
      [5999.0, 55, 0],
    ]),
  },
  ...FUTURES_BOOKS,
};

const tape = (rows: [string, number, number, 'buy' | 'sell'][]): Trade[] =>
  rows.map(([t, price, size, side]) => ({ time: seconds(t), price, size, side }));

/**
 * Fourteen seconds of trades against the regular-hours book above. At 10:14:07 one buyer sweeps
 * three price levels (all 231 at 6000.50, all 276 at 6000.75 and 93 at 6001.00); at 10:14:11 a
 * seller hits the new bid with 180 contracts.
 */
export const TAPES: Record<string, Trade[]> = {
  sweep: tape([
    ['10:14:01', 6000.5, 3, 'buy'],
    ['10:14:01', 6000.25, 1, 'sell'],
    ['10:14:02', 6000.25, 5, 'sell'],
    ['10:14:03', 6000.5, 2, 'buy'],
    ['10:14:04', 6000.5, 12, 'buy'],
    ['10:14:04', 6000.25, 4, 'sell'],
    ['10:14:05', 6000.25, 2, 'sell'],
    ['10:14:06', 6000.5, 1, 'buy'],
    ['10:14:07', 6000.5, 231, 'buy'],
    ['10:14:07', 6000.75, 276, 'buy'],
    ['10:14:07', 6001.0, 93, 'buy'],
    ['10:14:08', 6000.75, 6, 'sell'],
    ['10:14:09', 6001.0, 4, 'buy'],
    ['10:14:10', 6000.75, 3, 'sell'],
    ['10:14:11', 6000.75, 180, 'sell'],
    ['10:14:12', 6000.75, 2, 'sell'],
    ['10:14:13', 6001.0, 7, 'buy'],
    ['10:14:14', 6000.75, 1, 'sell'],
  ]),
  ...FUTURES_TAPES,
};

/**
 * Four one-minute footprint bars. Rows are [price, volume at the bid (sellers), volume at the ask
 * (buyers)]. 10:30 is balanced; 10:31 is a strong buying bar with stacked buy imbalances; 10:32
 * goes higher with milder buying; 10:33 makes a new high and then sellers take over.
 */
export const FOOTPRINTS: Record<string, FootprintBar[]> = {
  rally: [
    footprintBar('10:30', 6000.5, 6000.75, [
      [6001.0, 42, 45],
      [6000.75, 118, 131],
      [6000.5, 164, 150],
      [6000.25, 97, 88],
      [6000.0, 51, 23],
    ], TICK),
    footprintBar('10:31', 6000.75, 6001.75, [
      [6002.0, 28, 46],
      [6001.75, 61, 177],
      [6001.5, 55, 241],
      [6001.25, 48, 263],
      [6001.0, 72, 198],
      [6000.75, 84, 66],
      [6000.5, 39, 12],
    ], TICK),
    footprintBar('10:32', 6001.75, 6002.5, [
      [6002.75, 19, 41],
      [6002.5, 73, 129],
      [6002.25, 96, 142],
      [6002.0, 121, 133],
      [6001.75, 88, 74],
      [6001.5, 30, 9],
    ], TICK),
    footprintBar('10:33', 6002.5, 6002.0, [
      [6003.0, 64, 18],
      [6002.75, 152, 47],
      [6002.5, 188, 55],
      [6002.25, 174, 52],
      [6002.0, 109, 40],
      [6001.75, 22, 15],
    ], TICK),
  ],
  ...FUTURES_FOOTPRINTS,
};
