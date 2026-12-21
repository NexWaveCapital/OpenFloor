import { describe, expect, it } from 'vitest';
import { SCENARIOS, scenarioBars } from '../src/data/chart-scenarios';

describe('chart scenarios', () => {
  for (const name of Object.keys(SCENARIOS)) {
    it(`${name} has only valid bars`, () => {
      const bars = scenarioBars(name);
      expect(bars.length).toBeGreaterThan(0);
      bars.forEach((b, i) => {
        const where = `${name} bar ${i}`;
        expect(b.l, where).toBeLessThanOrEqual(Math.min(b.o, b.c));
        expect(b.h, where).toBeGreaterThanOrEqual(Math.max(b.o, b.c));
        expect(b.l, where).toBeGreaterThan(0);
        expect(b.v, where).toBeGreaterThanOrEqual(0);
      });
    });
  }

  it('split scenarios agree after the split and differ by the split ratio before it', () => {
    const raw = scenarioBars('split-unadjusted');
    const adj = scenarioBars('split-adjusted');
    expect(raw).toHaveLength(adj.length);
    expect(raw[45].c).toBe(adj[45].c);
    expect(raw[10].c).toBeCloseTo(adj[10].c * 2, 1);
    expect(raw[10].v).toBeCloseTo(adj[10].v / 2, -1);
  });
});
