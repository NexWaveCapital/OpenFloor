import { describe, expect, it } from 'vitest';
import {
  atr,
  bollinger,
  cumulativeDelta,
  ema,
  fibRetracements,
  macd,
  rsi,
  sma,
  swings,
  tpoProfile,
  volumeProfile,
  vwap,
} from '../src/lib/indicators';
import { clockLabels, groupBars, rng, simulateBars, type Bar } from '../src/lib/marketdata';

const bar = (o: number, h: number, l: number, c: number, v = 100, askVol?: number): Bar => ({ o, h, l, c, v, ...(askVol != null ? { askVol } : {}) });

describe('moving averages', () => {
  it('computes a simple moving average', () => {
    expect(sma([1, 2, 3, 4, 5], 3)).toEqual([null, null, 2, 3, 4]);
  });

  it('seeds the EMA with the SMA, then smooths by 2 / (n + 1)', () => {
    const e = ema([1, 2, 3, 4, 5], 3);
    expect(e.slice(0, 2)).toEqual([null, null]);
    expect(e[2]).toBeCloseTo(2, 10);
    expect(e[3]).toBeCloseTo(3, 10); // 4 * 0.5 + 2 * 0.5
    expect(e[4]).toBeCloseTo(4, 10);
  });
});

describe('oscillators', () => {
  // Closing prices from Wilder's worked example as reproduced in many textbooks.
  const closes = [44.34, 44.09, 44.15, 43.61, 44.33, 44.83, 45.1, 45.42, 45.84, 46.08, 45.89, 46.03, 45.61, 46.28, 46.28, 46.0, 46.03, 46.41, 46.22, 45.64];

  it('computes RSI with Wilder smoothing', () => {
    const r = rsi(closes, 14);
    expect(r[13]).toBeNull();
    expect(r[14]).toBeCloseTo(70.46, 1);
    expect(r[15]).toBeCloseTo(66.25, 1);
  });

  it('reports 100 when there were no losses', () => {
    expect(rsi([1, 2, 3, 4, 5, 6], 3)[3]).toBe(100);
  });

  it('builds MACD, signal and histogram', () => {
    const series = Array.from({ length: 60 }, (_, i) => 100 + i * 0.5);
    const m = macd(series);
    expect(m.macd[24]).toBeNull();
    expect(m.macd[25]).not.toBeNull();
    // A steady rise gives a positive MACD that settles at a constant.
    expect(m.macd[59]!).toBeGreaterThan(0);
    expect(m.signal[33]).not.toBeNull();
    expect(m.hist[59]!).toBeCloseTo(0, 2);
  });

  it('builds Bollinger Bands from the population standard deviation', () => {
    const b = bollinger([2, 4, 4, 4, 5, 5, 7, 9], 8, 2);
    expect(b.mid[7]).toBe(5);
    expect(b.upper[7]).toBe(9);
    expect(b.lower[7]).toBe(1);
  });
});

describe('ranges and volume', () => {
  it('uses gaps in the true range and Wilder-smooths ATR', () => {
    const bars = [bar(10, 11, 9, 10), bar(12, 13, 12, 12.5), bar(12, 12.5, 11.5, 12)];
    const a = atr(bars, 2);
    expect(a[0]).toBeNull();
    expect(a[1]).toBeCloseTo((2 + 3) / 2, 10); // second bar's true range runs from the prior close of 10 to 13
    expect(a[2]).toBeCloseTo((2.5 * 1 + 1) / 2, 10);
  });

  it('weights VWAP by volume and widens the bands with dispersion', () => {
    const v = vwap([bar(10, 10, 10, 10, 100), bar(20, 20, 20, 20, 300)]);
    expect(v.vwap[0]).toBe(10);
    expect(v.vwap[1]).toBe(17.5);
    expect(v.upper[1]! - v.vwap[1]!).toBeCloseTo(Math.sqrt(0.25 * 56.25 + 0.75 * 6.25), 10);
  });

  it('finds the point of control and a 70% value area', () => {
    const bars = [bar(10, 10, 10, 10, 50), bar(11, 11, 11, 11, 300), bar(12, 12, 12, 12, 100), bar(9, 9, 9, 9, 30), bar(13, 13, 13, 13, 20)];
    const p = volumeProfile(bars, 1);
    expect(p.poc).toBe(11);
    expect(p.total).toBe(500);
    // 300 at the POC, then 12 (100) is added before 10 (50): 400 of 500 = 80%.
    expect([p.val, p.vah]).toEqual([11, 12]);
  });

  it('spreads a bar evenly over the levels it traded', () => {
    const p = volumeProfile([bar(10, 12, 10, 11, 90)], 1);
    expect(p.rows.map((r) => r.volume)).toEqual([30, 30, 30]);
  });

  it('letters a market profile and measures the initial balance', () => {
    const t = tpoProfile([[bar(10, 11, 10, 11)], [bar(11, 12, 11, 12)], [bar(11, 11, 10, 10)]], 1);
    expect(t.rows).toEqual([
      { price: 10, letters: 'AC' },
      { price: 11, letters: 'ABC' },
      { price: 12, letters: 'B' },
    ]);
    expect(t.poc).toBe(11);
    expect([t.ibLow, t.ibHigh]).toEqual([10, 12]);
  });

  it('accumulates delta from volume at the ask and bid', () => {
    expect(cumulativeDelta([bar(1, 1, 1, 1, 100, 70), bar(1, 1, 1, 1, 100, 20)])).toEqual([40, -20]);
  });
});

describe('structure helpers', () => {
  it('finds swing highs and lows', () => {
    const highs = [1, 2, 5, 2, 1, 2, 3];
    const bars = highs.map((h) => bar(h, h, h - 1, h));
    const s = swings(bars, 2);
    expect(s.highs).toEqual([2]);
    expect(s.lows).toEqual([4]);
  });

  it('measures Fibonacci retracements of an up move', () => {
    const f = fibRetracements(100, 200);
    expect(f.find((x) => x.ratio === 0.5)!.price).toBe(150);
    expect(f.find((x) => x.ratio === 0.618)!.price).toBeCloseTo(138.2, 10);
  });
});

describe('simulated bars', () => {
  it('is deterministic for a seed', () => {
    const a = rng(42);
    const b = rng(42);
    expect([a(), a()]).toEqual([b(), b()]);
  });

  it('follows its path, keeps highs and lows around the body, and opens gaps', () => {
    const bars = simulateBars({ seed: 3, bars: 40, path: [[0, 100], [19, 100], [20, 110], [39, 112]], noise: 0.4, wick: 0.3, volume: 1000, gaps: [20] });
    expect(bars).toHaveLength(40);
    for (const b of bars) {
      expect(b.h).toBeGreaterThanOrEqual(Math.max(b.o, b.c));
      expect(b.l).toBeLessThanOrEqual(Math.min(b.o, b.c));
      expect(b.askVol).toBeGreaterThan(0);
      expect(b.askVol).toBeLessThan(b.v);
    }
    expect(bars[20]!.l).toBeGreaterThan(bars[19]!.h);
    expect(Math.abs(bars[39]!.c - 112)).toBeLessThan(2);
  });

  it('labels intraday bars by clock time', () => {
    const label = clockLabels(9 * 60 + 30, 5, 6);
    expect(label(0)).toBe('9:30');
    expect(label(6)).toBe('10:00');
    expect(label(1)).toBeUndefined();
  });
});

describe('groupBars', () => {
  const daily: Bar[] = [
    { o: 10, h: 11, l: 9.5, c: 10.5, v: 100 },
    { o: 10.5, h: 12, l: 10, c: 11.8, v: 200 },
    { o: 11.8, h: 12.2, l: 11, c: 11.2, v: 150 },
    { o: 11.2, h: 11.5, l: 10.2, c: 10.4, v: 120 },
    { o: 10.4, h: 10.9, l: 9.8, c: 10.7, v: 90 },
  ];
  it('takes the first open, extreme high and low, last close and total volume', () => {
    const [a, b] = groupBars(daily, 3, (k) => `Week ${k + 1}`);
    expect(a).toEqual({ o: 10, h: 12.2, l: 9.5, c: 11.2, v: 450, label: 'Week 1' });
    expect(b).toEqual({ o: 11.2, h: 11.5, l: 9.8, c: 10.7, v: 210, label: 'Week 2' });
  });
  it('rejects a size that is not a positive integer', () => {
    expect(() => groupBars(daily, 0)).toThrow();
    expect(() => groupBars(daily, 2.5)).toThrow();
  });
});

