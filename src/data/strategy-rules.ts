/**
 * The example rule sets used in the Trading Strategies lessons, written as code so that every trade
 * a lesson quotes is the result of applying the written rule to a simulated chart. `<RuleTrades>`
 * renders them and tests/strategy-rules.test.ts pins the figures. They are teaching examples, not
 * recommendations, and none has been fitted to a real market.
 */
import { atr, bollinger, ema, sma, vwap } from '../lib/indicators';
import { priorHigh, priorLow, runRules, type Rules, type Side, type Trade } from '../lib/backtest';
import type { Bar } from '../lib/marketdata';
import { scenarioBars } from './chart-scenarios';
import { FUTURES_RULES } from './strategy-rules-futures';

const cents = (x: number) => Number(x.toFixed(2));

export interface OpeningRange {
  high: number;
  low: number;
}

/** High and low of the first `n` bars of a session (6 five-minute bars = 30 minutes). */
export function openingRange(bars: Bar[], n = 6): OpeningRange {
  const first = bars.slice(0, n);
  return { high: Math.max(...first.map((b) => b.h)), low: Math.min(...first.map((b) => b.l)) };
}

/** Smallest price step in a scenario: futures sessions trade in quarter points, stocks in cents. */
const tickOf = (bars: Bar[]) => (bars.every((b) => Number.isInteger(b.c * 4)) ? 0.25 : 0.01);

type RuleFactory = (bars: Bar[]) => Rules;

export const RULES = {
  /** Trend following: buy a close above the highest high of the last 20 days, exit below the 10-day low. */
  'trend-20-10': (bars) => {
    const a = atr(bars, 20);
    return {
      enter: (i) => {
        const high = priorHigh(bars, i, 20);
        return high != null && a[i] != null && bars[i]!.c > high ? { side: 1, stop: cents(bars[i]!.c - 2 * a[i]!) } : null;
      },
      exit: (i) => {
        const low = priorLow(bars, i, 10);
        return low != null && bars[i]!.c < low;
      },
    };
  },
  /** Breakout: as above, with the stop one ATR below the broken high. */
  breakout: (bars) => breakout(bars, 0),
  /** The same breakout, taken only on volume at least 1.5 times its 20-day average. */
  'breakout-volume': (bars) => breakout(bars, 1.5),
  /** Pullback: in an uptrend, buy the first close above the previous high after a touch of the 20-day EMA. */
  pullback: (bars) => {
    const c = bars.map((b) => b.c);
    const e = ema(c, 20);
    const s = sma(c, 50);
    return {
      enter: (i) => {
        if (i < 60 || s[i - 10] == null) return null;
        const up = c[i]! > s[i]! && s[i]! > s[i - 10]!;
        const touched = [0, 1, 2].some((k) => bars[i - k]!.l <= e[i - k]!);
        if (!up || !touched || c[i]! <= e[i]! || c[i]! <= bars[i - 1]!.h) return null;
        const stop = cents(Math.min(...bars.slice(i - 5, i + 1).map((b) => b.l)) - 0.1);
        return { side: 1, stop, target: cents(c[i]! + 2 * (c[i]! - stop)) };
      },
    };
  },
  /** Mean reversion: buy a close below the lower Bollinger Band (20, 2), exit above the middle band, stop 2 ATR. */
  'mean-reversion': (bars) => {
    const c = bars.map((b) => b.c);
    const bb = bollinger(c, 20, 2);
    const a = atr(bars, 14);
    return {
      enter: (i) => (bb.lower[i] != null && c[i]! < bb.lower[i]! ? { side: 1, stop: cents(c[i]! - 2 * a[i]!) } : null),
      exit: (i) => c[i]! > bb.mid[i]!,
    };
  },
  /** The mirror image: sell short a close above the upper band, cover below the middle band. */
  'mean-reversion-short': (bars) => {
    const c = bars.map((b) => b.c);
    const bb = bollinger(c, 20, 2);
    const a = atr(bars, 14);
    return {
      enter: (i) => (bb.upper[i] != null && c[i]! > bb.upper[i]! ? { side: -1, stop: cents(c[i]! + 2 * a[i]!) } : null),
      exit: (i) => c[i]! < bb.mid[i]!,
    };
  },
  /** Range: buy near 120.40 support and sell near 124.40 resistance on a reversal bar, target the other side. */
  range: (bars) => {
    const support = 120.4;
    const resistance = 124.4;
    return {
      enter: (i) => {
        if (i < 36) return null;
        const b = bars[i]!;
        if (b.l <= support + 0.4 && b.c > b.o && b.c > support && b.c < support + 1.2) return { side: 1, stop: cents(support - 0.8), target: cents(resistance - 0.3) };
        if (b.h >= resistance - 0.4 && b.c < b.o && b.c < resistance && b.c > resistance - 1.2) return { side: -1, stop: cents(resistance + 0.8), target: cents(support + 0.3) };
        return null;
      },
    };
  },
  /** Opening range breakout with the stop on the far side of the 30-minute range; out at the close. */
  'orb-far': (bars) => orb(bars, 'far'),
  /** The same breakout with the stop at the middle of the range. */
  'orb-mid': (bars) => orb(bars, 'mid'),
  /** VWAP reversion: fade a close two standard deviations from VWAP, exit at VWAP, stop 1.5 more. */
  'vwap-reversion': (bars) => {
    const v = vwap(bars, 2);
    return {
      lastEntry: 66,
      enter: (i) => {
        if (i < 11) return null;
        const c = bars[i]!.c;
        const sd = (v.upper[i]! - v.vwap[i]!) / 2;
        if (c < v.lower[i]!) return { side: 1, stop: cents(c - 1.5 * sd) };
        if (c > v.upper[i]!) return { side: -1, stop: cents(c + 1.5 * sd) };
        return null;
      },
      exit: (i, t) => (bars[i]!.c - v.vwap[i]!) * t.side >= 0,
    };
  },
  /** VWAP pullback: price holding above VWAP all hour, dips to it, and closes above the previous high. */
  'vwap-pullback': (bars) => {
    const v = vwap(bars, 1).vwap;
    const a = atr(bars, 14);
    const tick = tickOf(bars);
    return {
      lastEntry: 66,
      enter: (i) => {
        if (i < 14) return null;
        const above = Array.from({ length: 12 }, (_, k) => bars[i - 11 + k]!.c > v[i - 11 + k]!).filter(Boolean).length;
        const near = [0, 1, 2].some((k) => bars[i - k]!.l <= v[i - k]! + 0.25 * a[i]!);
        if (above < 9 || !near || bars[i]!.c <= v[i]! || bars[i]!.c <= bars[i - 1]!.h) return null;
        return { side: 1, stop: cents(Math.min(...bars.slice(i - 3, i + 1).map((b) => b.l)) - tick) };
      },
      exit: (i) => bars[i]!.c < v[i]!,
    };
  },
  // Rule sets for the advanced futures lessons.
  ...FUTURES_RULES,
} satisfies Record<string, RuleFactory>;

export type RuleId = keyof typeof RULES;

function breakout(bars: Bar[], minVolume: number): Rules {
  const a = atr(bars, 14);
  const v = sma(bars.map((b) => b.v), 20);
  return {
    enter: (i) => {
      const high = priorHigh(bars, i, 20);
      if (high == null || a[i] == null || v[i - 1] == null) return null;
      if (bars[i]!.c <= high || bars[i]!.v < minVolume * v[i - 1]!) return null;
      return { side: 1, stop: cents(high - a[i]!) };
    },
    exit: (i) => {
      const low = priorLow(bars, i, 10);
      return low != null && bars[i]!.c < low;
    },
  };
}

function orb(bars: Bar[], where: 'far' | 'mid'): Rules {
  const { high, low } = openingRange(bars);
  const tick = tickOf(bars);
  const mid = Math.round((high + low) / 2 / tick) * tick;
  return {
    lastEntry: 66,
    maxTrades: 2,
    enter: (i) => {
      if (i < 6) return null;
      const c = bars[i]!.c;
      const side: Side | 0 = c > high ? 1 : c < low ? -1 : 0;
      if (!side) return null;
      return { side, stop: cents(where === 'mid' ? mid : side === 1 ? low - tick : high + tick) };
    },
  };
}

const cache = new Map<string, Trade[]>();

/** Trades a rule set produces on a named chart scenario. */
export function ruleTrades(rule: RuleId, scenario: string): Trade[] {
  const key = `${rule}|${scenario}`;
  let hit = cache.get(key);
  if (!hit) {
    const factory = RULES[rule];
    if (!factory) throw new Error(`Unknown rule set "${rule}"`);
    const bars = scenarioBars(scenario);
    hit = runRules(bars, factory(bars));
    cache.set(key, hit);
  }
  return hit;
}

/** Sum of the results as they are printed (two decimals), so that a table adds up for the reader. */
export function totalR(trades: Trade[]): number {
  return trades.reduce((sum, t) => sum + Math.round(t.r * 100), 0) / 100;
}
