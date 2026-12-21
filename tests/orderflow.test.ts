import { describe, expect, it } from 'vitest';
import { BOOKS, FOOTPRINTS, TAPES, TICK } from '../src/data/orderflow';
import { CURVES } from '../src/data/forward-curves';
import {
  bestAsk,
  bestBid,
  clock,
  cumulative,
  depth,
  footprintBar,
  footprintFromTrades,
  imbalances,
  seconds,
  spreadTicks,
  stackedImbalances,
  volumeAtPrice,
  walkBook,
} from '../src/lib/orderflow';
import { basis, curveShape, fairValue, rollReturn } from '../src/lib/futures';

describe('order books', () => {
  for (const [name, b] of Object.entries(BOOKS)) {
    it(`${name} is a valid, uncrossed ladder on the tick grid`, () => {
      expect(spreadTicks(b.levels, TICK)).toBeGreaterThanOrEqual(1);
      for (const l of b.levels) {
        expect(Math.abs(Math.round(l.price / TICK) * TICK - l.price)).toBeLessThan(1e-9);
        expect(l.bid != null && l.ask != null).toBe(false);
        if (l.bid != null) expect(l.price).toBeLessThanOrEqual(bestBid(b.levels));
        if (l.ask != null) expect(l.price).toBeGreaterThanOrEqual(bestAsk(b.levels));
      }
    });
  }

  it('walks the book for a market order', () => {
    const w = walkBook(BOOKS.overnight!.levels, 'buy', 150);
    expect(w.fills).toEqual([
      { price: 6000.5, size: 31 },
      { price: 6000.75, size: 44 },
      { price: 6001, size: 38 },
      { price: 6001.25, size: 37 },
    ]);
    expect(w.avgPrice).toBeCloseTo(6000.885, 6);
    expect(w.unfilled).toBe(0);
    expect(walkBook(BOOKS.rth!.levels, 'buy', 150).avgPrice).toBe(6000.5);
    expect(walkBook(BOOKS.overnight!.levels, 'buy', 600).unfilled).toBe(328);
    expect(() => walkBook(BOOKS.rth!.levels, 'sell', 0)).toThrow();
  });

  it('measures depth', () => {
    expect(depth(BOOKS.rth!.levels, 'bid', 5)).toBe(1682);
    expect(depth(BOOKS.overnight!.levels, 'ask', 5)).toBe(212);
  });
});

describe('tape', () => {
  it('splits volume by aggressor at each price', () => {
    const t = TAPES.sweep!;
    expect(volumeAtPrice(t)).toEqual([
      { price: 6001, bid: 0, ask: 104 },
      { price: 6000.75, bid: 192, ask: 276 },
      { price: 6000.5, bid: 0, ask: 249 },
      { price: 6000.25, bid: 12, ask: 0 },
    ]);
    const bar = footprintFromTrades('tape', t, TICK);
    expect(bar.volume).toBe(833);
    expect(bar.delta).toBe(425);
  });

  it('is in time order', () => {
    const t = TAPES.sweep!;
    t.forEach((x, i) => i && expect(x.time).toBeGreaterThanOrEqual(t[i - 1]!.time));
  });

  it('converts clock times', () => {
    expect(seconds('10:14:07')).toBe(36847);
    expect(clock(36847)).toBe('10:14:07');
  });
});

describe('footprint', () => {
  const bars = FOOTPRINTS.rally!;
  it('computes volume, delta and point of control per bar', () => {
    expect(bars.map((b) => b.volume)).toEqual([909, 1390, 955, 936]);
    expect(bars.map((b) => b.delta)).toEqual([-35, 616, 101, -482]);
    expect(cumulative(bars.map((b) => b.delta))).toEqual([-35, 581, 682, 200]);
    expect(bars.map((b) => b.poc)).toEqual([6000.5, 6001.25, 6002, 6002.5]);
  });

  it('finds the stacked imbalances the lesson describes', () => {
    expect(imbalances(bars[0]!, TICK)).toEqual([]);
    expect(stackedImbalances(imbalances(bars[1]!, TICK), TICK)).toEqual([{ side: 'buy', from: 6001.25, to: 6001.75 }]);
    expect(imbalances(bars[2]!, TICK)).toEqual([]);
    expect(stackedImbalances(imbalances(bars[3]!, TICK), TICK)).toEqual([{ side: 'sell', from: 6002.25, to: 6002.75 }]);
  });

  it('rejects bad bars', () => {
    expect(() => footprintBar('x', 10, 12, [[10, 1, 1], [10.25, 1, 1]], TICK)).toThrow();
    expect(() => footprintBar('x', 10, 10, [[10, 1, 1], [10, 2, 2]], TICK)).toThrow();
    expect(() => footprintBar('x', 10, 10, [[10.1, 1, 1]], TICK)).toThrow();
  });

  it('fills untraded prices inside the range with zero rows', () => {
    const b = footprintBar('x', 10, 10.5, [[10, 1, 2], [10.5, 3, 4]], TICK);
    expect(b.cells.map((c) => c.price)).toEqual([10.5, 10.25, 10]);
    expect(b.cells[1]).toEqual({ price: 10.25, bid: 0, ask: 0 });
  });
});

describe('futures pricing', () => {
  it('prices an index future by cost of carry and converges to spot', () => {
    expect(fairValue(6000, 0.04, 0.013, 90)).toBeCloseTo(6039.95, 2);
    expect(fairValue(6000, 0.04, 0.013, 0)).toBe(6000);
    expect(basis(fairValue(6000, 0.04, 0.013, 30), 6000)).toBeCloseTo(13.32, 2);
    expect(() => fairValue(6000, 0.04, 0.013, -1)).toThrow();
  });

  it('classifies the example curves', () => {
    expect(curveShape(CURVES['oil-contango']!.prices)).toBe('contango');
    expect(curveShape(CURVES['oil-backwardation']!.prices)).toBe('backwardation');
    expect(curveShape([1, 2, 1])).toBe('mixed');
    expect(rollReturn(70, 70.55)).toBeCloseTo(-0.0078, 4);
  });
});
