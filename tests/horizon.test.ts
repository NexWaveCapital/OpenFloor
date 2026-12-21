import { describe, expect, it } from 'vitest';
import { defaultHorizons, horizonLabel, horizonSeries } from '../src/lib/horizon';
import { horizonPnl } from '../src/lib/pricing';
import { payoff, type Leg } from '../src/lib/options';

const longCall: Leg[] = [{ side: 'long', kind: 'call', strike: 100, premium: 3.02, quantity: 1 }];

describe('horizon curves', () => {
  it('chooses today, halfway and expiration', () => {
    expect(defaultHorizons(30)).toEqual([0, 15, 30]);
    expect(defaultHorizons(1)).toEqual([0, 1]);
    expect(defaultHorizons(2)).toEqual([0, 1, 2]);
  });

  it('labels curves by time to expiration', () => {
    expect(horizonLabel(0, 30, 30)).toBe('Today (30 days to expiration)');
    expect(horizonLabel(15, 30, 30)).toBe('15 days to expiration');
    expect(horizonLabel(30, 30, 30)).toBe('At expiration');
    expect(horizonLabel(30, 30, 60)).toBe('At the near-term expiration (day 30)');
  });

  it('matches the expiration payoff on the last curve and the model today', () => {
    const r = horizonSeries(longCall, { days: 30, horizons: [0, 30], vol: 0.25, rate: 0.04 });
    expect(r.series).toHaveLength(2);
    expect(r.strikes).toEqual([100]);
    for (const [x, y] of r.series[1]!.points) expect(y).toBeCloseTo(payoff(longCall, x), 6);
    const today = r.series[0]!.points.find(([x]) => x === 100)!;
    // The 30-day 100 call is worth $3.02 at the model defaults, so buying it at $3.02 is flat at $100.
    expect(Math.abs(today[1])).toBeLessThan(1);
    expect(today[1]).toBeCloseTo(horizonPnl(longCall, 100, { elapsed: 0, days: 30, vol: 0.25, rate: 0.04 }), 9);
  });

  it('describes each curve for screen readers', () => {
    const r = horizonSeries(longCall, { days: 30, horizons: [0, 30], vol: 0.25, rate: 0.04 });
    expect(r.desc).toMatch(/^Model profit and loss at 25% volatility/);
    expect(r.desc).toContain('Today (30 days to expiration):');
    expect(r.desc).toContain('At expiration:');
  });
});
