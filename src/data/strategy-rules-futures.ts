/**
 * Example rule sets for the advanced futures lessons, applied to the simulated sessions in
 * src/data/chart-scenarios-futures.ts. Like the others they are teaching examples: the levels and
 * numbers were chosen to be easy to follow, not fitted to any market.
 */
import type { Rules } from '../lib/backtest';
import { atr, ema, sma, volumeProfile, type Profile } from '../lib/indicators';
import type { Bar } from '../lib/marketdata';
import { FAILED_BREAK_LEVEL } from './chart-scenarios-futures';

export const TICK = 0.25;
const grid = (x: number) => Math.round(x / TICK) * TICK;

/** Bars in one regular session of five-minute bars. */
export const SESSION = 78;
/** Row height of the profiles used in the volume profile strategy lesson. */
export const PROFILE_STEP = 1;

/** Volume profile of the first session of a two-session scenario. */
export const priorDayProfile = (bars: Bar[]): Profile => volumeProfile(bars.slice(0, SESSION), PROFILE_STEP);

/** High and low of the first hour (twelve five-minute bars). */
export function initialBalance(bars: Bar[]): { high: number; low: number } {
  const first = bars.slice(0, 12);
  return { high: Math.max(...first.map((b) => b.h)), low: Math.min(...first.map((b) => b.l)) };
}

export const FUTURES_RULES = {
  /**
   * Failed breakout: after a close above the marked level, sell short the first close back below it
   * within an hour. Stop one tick above the highest price of the attempt, target twice the risk.
   */
  'failed-break-high': (bars: Bar[]): Rules => ({
    maxTrades: 1,
    enter: (i) => {
      const level = FAILED_BREAK_LEVEL;
      if (i < 1 || bars[i]!.c >= level || bars[i - 1]!.c < level) return null;
      let k = i - 1;
      while (k > 0 && bars[k - 1]!.c >= level) k--;
      if (i - k > 12) return null;
      const stop = Math.max(...bars.slice(k, i + 1).map((b) => b.h)) + TICK;
      const risk = stop - bars[i]!.c;
      return { side: -1, stop, target: grid(bars[i]!.c - 2 * risk) };
    },
  }),
  /**
   * Return to value: the session opens above the previous day's value area, then two half-hour
   * closes in a row are back inside it. Sell short for a move to the other side of value, with the
   * stop a tick above the session high.
   */
  'value-rotation': (bars: Bar[]): Rules => {
    const p = priorDayProfile(bars);
    return {
      maxTrades: 1,
      enter: (i) => {
        const k = i - SESSION;
        if (k < 11 || k % 6 !== 5 || bars[SESSION]!.o <= p.vah) return null;
        const inside = (j: number) => bars[j]!.c < p.vah && bars[j]!.c > p.val;
        if (!inside(i) || !inside(i - 6)) return null;
        return { side: -1, stop: Math.max(...bars.slice(SESSION, i + 1).map((b) => b.h)) + TICK, target: p.val };
      },
    };
  },
  /** Initial balance break: trade a close outside the first hour's range, stop at its middle, out at the close. */
  'ib-break': (bars: Bar[]): Rules => {
    const ib = initialBalance(bars);
    const mid = grid((ib.high + ib.low) / 2);
    return {
      lastEntry: 66,
      maxTrades: 2,
      enter: (i) => {
        if (i < 12) return null;
        const c = bars[i]!.c;
        return c > ib.high ? { side: 1, stop: mid } : c < ib.low ? { side: -1, stop: mid } : null;
      },
    };
  },
  /**
   * Daily pullback: with the 20-day average above the 50-day, buy a close above the previous day's
   * high after a touch of the 20-day average. Stop two ATR below the close, trailed at three ATR
   * below the highest close.
   */
  'futures-swing': (bars: Bar[]): Rules => {
    const c = bars.map((b) => b.c);
    const e = ema(c, 20);
    const s = sma(c, 50);
    const a = atr(bars, 14);
    return {
      enter: (i) => {
        if (i < 50) return null;
        const touched = [0, 1, 2].some((k) => bars[i - k]!.l <= e[i - k]!);
        if (e[i]! <= s[i]! || !touched || c[i]! <= bars[i - 1]!.h) return null;
        return { side: 1, stop: grid(c[i]! - 2 * a[i]!) };
      },
      trail: (i, t) => grid(Math.max(...c.slice(t.entry, i + 1)) - 3 * a[i]!),
    };
  },
};
