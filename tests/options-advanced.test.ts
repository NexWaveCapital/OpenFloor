/** Figures quoted in the advanced options lessons, recalculated from the same data and simulations. */
import { describe, expect, it } from 'vitest';
import {
  backVol, BROKEN_WING, bookGreeks, CONDOR, EARNINGS_TRADES, eventMove, expectation, FAT_TAILS, forwardVol, gammaExposure, GEX_CHAIN, hedgedMany, holdMonths, morningAverage,
  nextMorning, option, PROTECT, protectedOutcome, PROTECTION, protectionOverTime, putMarket, sellPuts, SHORT_BOTH, skewVol, STRANGLE, stress, stressByLine, strikeAtDelta, TERM, TERM_DAYS, zeroGamma,
} from '../src/data/options-advanced';
import { analyze, netPremium, payoff } from '../src/lib/options';
import { blackScholes, horizonPnl, positionGreeks } from '../src/lib/pricing';
import { mean } from '../src/lib/risk';

const round = (n: number, d = 2) => Number((n + Math.sign(n) * 1e-9).toFixed(d));
const pct = (n: number, d = 1) => round(n * 100, d);
const whole = (n: number) => Math.round(n) + 0;

describe('multi-leg analysis', () => {
  const inputs = { days: 30, vol: 0.25, rate: 0.04 };
  it('payoff of the broken-wing butterfly', () => {
    expect(BROKEN_WING.map((l) => l.premium)).toEqual([3.02, 1.17, 0.2]);
    const s = analyze(BROKEN_WING);
    expect([round(s.maxProfit!), round(s.maxLoss!), ...s.breakevens.map((b) => round(b)), round(netPremium(BROKEN_WING))]).toEqual([412, -288, 100.88, 109.12, -88]);
    expect(whole(payoff(BROKEN_WING, 90))).toBe(-88);
  });
  it('before expiration', () => {
    const at = (elapsed: number) => [100, 105, 110, 115].map((p) => whole(horizonPnl(BROKEN_WING, p, { ...inputs, elapsed })));
    expect([at(0), at(20), at(28)]).toEqual([[1, -5, -75, -167], [31, 101, -49, -221], [-14, 257, -73, -281]]);
    const g = positionGreeks(BROKEN_WING, { ...inputs, spot: 100 });
    expect([round(g.delta, 0), round(g.gamma, 1), round(g.theta), round(g.vega, 1)]).toEqual([5, -1.9, 1.62, -4]);
    expect(positionGreeks(BROKEN_WING, { ...inputs, spot: 103 }).delta).toBeLessThan(0);
  });
  it('real prices and the regular butterfly', () => {
    expect(round(3.04 - 2 * 1.15 + 0.22)).toBe(0.96);
    const regular = analyze([BROKEN_WING[0]!, BROKEN_WING[1]!, { ...BROKEN_WING[2]!, strike: 110, premium: round(option('call', 110, 30, 0.25).price) }]);
    expect([round(regular.maxProfit!), round(regular.maxLoss!)]).toEqual([397, -103]);
  });
});

describe('volatility trading', () => {
  it('one hedged day', () => {
    const value = (spot: number, days: number) => {
      const o = (type: 'call' | 'put') => blackScholes({ type, spot, strike: 100, years: days / 252, vol: 0.25, rate: 0 });
      return { price: o('call').price + o('put').price, delta: o('call').delta + o('put').delta, gamma: 2 * o('call').gamma, vega: 2 * o('call').vega };
    };
    const now = value(100, 21);
    expect([round(now.price), round(now.gamma), round(now.vega)]).toEqual([5.76, 0.11, 0.23]);
    expect(pct(0.25 / Math.sqrt(252), 2)).toBe(1.57);
    expect([0, 0.005, 0.01, 0.0157, 0.02, 0.03].map((m) => round(value(100 * (1 + m), 20).price - now.price - now.delta * 100 * m) + 0)).toEqual([-0.14, -0.12, -0.08, 0, 0.08, 0.35]);
  });
  it('a month of hedging', () => {
    const rows = [0.15, 0.2, 0.25, 0.3, 0.4].map((v) => hedgedMany(v)).map((r) => [whole(r.mean * 100), whole(r.low * 100), whole(r.high * 100), pct(r.winners, 0)]);
    expect(rows).toEqual([[-233, -393, -91, 0], [-117, -288, 27, 9], [-1, -177, 174, 49], [115, -81, 365, 82], [347, 61, 805, 99]]);
  });
});

describe('skew and term structure', () => {
  it('prices on the curve', () => {
    const row = (type: 'call' | 'put', k: number) => [round(option(type, k, 30, 0.25).price), pct(skewVol(k)), round(option(type, k, 30, skewVol(k)).price)];
    expect([row('put', 90), row('put', 95), row('put', 100), row('call', 105), row('call', 110)]).toEqual([[0.19, 32, 0.51], [0.9, 28, 1.15], [2.69, 25, 2.69], [1.17, 22.9, 0.97], [0.35, 21.7, 0.2]]);
  });
  it('risk reversal', () => {
    const [p, c] = [strikeAtDelta('put', -0.25), strikeAtDelta('call', 0.25)];
    expect([round(p.strike, 1), pct(p.vol), round(c.strike, 1), pct(c.vol), pct(c.vol - p.vol)]).toEqual([95.4, 27.7, 105.1, 22.9, -4.8]);
  });
  it('forward volatility', () => {
    const f = (k: 'calm' | 'stressed') => pct(forwardVol(TERM[k][1], TERM_DAYS[1], TERM[k][2], TERM_DAYS[2]));
    expect([f('calm'), f('stressed')]).toEqual([19.3, 28.3]);
  });
});

describe('portfolio Greeks', () => {
  const g = bookGreeks();
  it('the table', () => {
    expect(g.rows.map((r) => [whole(r.delta), round(r.gamma, 1), whole(r.theta), whole(r.vega), whole(r.betaDelta), whole(r.dollarsPerPercent), whole(r.vega30)])).toEqual([
      [43, -1.5, 18, -112, 43, 258, -91], [148, -3.3, 22, -28, 67, 401, -28], [546, 58.2, -26, 96, 60, 360, 68], [-36, -96.2, 27, -91, -2, -11, -91],
    ]);
    expect([g.theta, g.vega, g.betaDelta, g.dollarsPerPercent, g.vega30].map(whole)).toEqual([42, -134, 168, 1007, -142]);
    expect([whole(g.rows.reduce((a, r) => a + r.delta, 0)), round(g.rows.reduce((a, r) => a + r.gamma, 0), 1)]).toEqual([701, -42.9]);
  });
  it('the stress table', () => {
    expect([-0.1, -0.05, 0, 0.05, 0.1].map((m) => [-0.05, 0, 0.05, 0.15].map((v) => whole(stress(m, v))))).toEqual([
      [-12_714, -12_271, -12_047, -11_888], [-5274, -5785, -6133, -6632], [671, 0, -630, -1622], [4676, 4344, 3858, 2810], [7914, 7723, 7429, 6594],
    ]);
    expect(stressByLine(-0.1, 0.15).map((r) => whole(r.pnl))).toEqual([-4093, -4926, -1334, -1535]);
  });
});

describe('gamma exposure and dealer hedging', () => {
  it('by strike and in total', () => {
    const g = gammaExposure();
    expect(g.rows.map((r) => [r.calls, r.puts, r.net].map((x) => whole(x / 1e6)))).toEqual([[7, -121, -114], [24, -264, -240], [100, -402, -301], [393, -411, -18], [618, -124, 494], [263, -24, 239], [39, -2, 37]]);
    expect([whole(g.total / 1e6), zeroGamma(), whole(gammaExposure(6000, SHORT_BOTH).total / 1e6), zeroGamma(SHORT_BOTH)]).toEqual([97, 5989, -2791, null]);
    expect(whole((round(g.rows[4]!.gamma, 5) * GEX_CHAIN[4].calls * 100 * 6000 * 60) / 1e6)).toBe(618);
  });
  it('hedges of a dealer', () => {
    expect([98, 100, 102].map((s) => round(option('call', 100, 30, 0.25, s).delta, 3))).toEqual([0.421, 0.533, 0.64]);
    expect([0.25, 0.3, 0.35, 0.4].map((v) => round(option('put', 90, 30, v).delta, 3))).toEqual([-0.06, -0.096, -0.129, -0.158]);
    expect([10, 5, 3, 1].map((d) => [round(option('call', 97, d, 0.25).delta, 3), round(option('call', 103, d, 0.25).delta, 3)])).toEqual([[0.783, 0.252], [0.859, 0.164], [0.915, 0.101], [0.99, 0.012]]);
  });
});

describe('hedging with options', () => {
  it('prices and outcomes', () => {
    expect([PROTECTION.put[0]!.premium, PROTECTION.spread[1]!.premium, PROTECTION.collar[1]!.premium]).toEqual([10.48, 3.88, 3.59]);
    expect(Object.values(PROTECTION).map((l) => whole(netPremium(l)))).toEqual([-4192, -2640, -2756]);
    expect(Object.values(PROTECTION).map((l) => pct(-netPremium(l) / PROTECT.value))).toEqual([1.7, 1.1, 1.1]);
    const row = (m: number) => {
      const o = protectedOutcome(m);
      return [o.stocks, o.put, o.spread, o.collar].map(whole);
    };
    expect([-0.2, -0.15, -0.1, -0.05, 0, 0.05, 0.1].map(row)).toEqual([
      [-52_800, -20_992, -31_440, -19_556], [-39_600, -19_792, -18_240, -18_356], [-26_400, -18_592, -17_040, -17_156], [-13_200, -17_392, -15_840, -15_956],
      [0, -4192, -2640, -2756], [13_200, 9008, 10_560, 10_444], [26_400, 22_208, 23_760, 17_644],
    ]);
  });
  it('protection over ten years', () => {
    const r = protectionOverTime();
    expect([r.stock, r.put, r.less].map((x) => [pct(x.perYear), pct(x.drawdown)])).toEqual([[8.1, 28.9], [5, 23.3], [7.1, 19.4]]);
    expect(pct(r.premium * 4, 0)).toBe(7);
  });
});

describe('earnings trades', () => {
  it('event move and prices', () => {
    expect([pct(eventMove()), round(eventMove() ** 2, 5), pct(backVol())]).toEqual([7.4, 0.00542, 37.9]);
    expect(Object.values(EARNINGS_TRADES).map((l) => whole(netPremium(l)))).toEqual([-662, 125, -251, -152]);
    expect(analyze(EARNINGS_TRADES.condor).maxLoss).toBeCloseTo(-575, 6);
    expect(mean([3, 9, 4, 6, 2, 11, 5, 4])).toBe(5.5);
  });
  it('the next morning', () => {
    const row = (m: number) => (['straddle', 'condor', 'spread', 'calendar'] as const).map((k) => whole(nextMorning(EARNINGS_TRADES[k], m)));
    expect([-0.15, -0.1, -0.05, 0, 0.05, 0.1, 0.15].map(row)).toEqual([
      [831, -444, -251, -138], [332, -123, -251, -94], [-136, 86, -235, 2], [-355, 120, -98, 75], [-118, 69, 217, 25], [346, -138, 466, -54], [845, -411, 540, -97],
    ]);
    expect(whole((option('call', 100, 6, 0.3, 105).price - 3.35) * 100)).toBe(190);
    for (const [m, sign] of [[-0.064, -1], [-0.067, 1], [0.062, -1], [0.065, 1]] as const) expect(Math.sign(nextMorning(EARNINGS_TRADES.straddle, m))).toBe(sign);
  });
  it('averages', () => {
    const daily = Math.sqrt(eventMove() ** 2 + 0.3 ** 2 / 365);
    expect(pct(daily)).toBe(7.5);
    const row = (sd: number) => (['straddle', 'condor', 'spread', 'calendar'] as const).map((k) => whole(morningAverage(EARNINGS_TRADES[k], sd)));
    expect([0.045, daily, 0.09].map(row)).toEqual([[-190, 79, -40, 34], [12, -4, 2, -2], [118, -49, 16, -16]]);
  });
});

describe('assignment and expiration', () => {
  it('the spread that lost more than its maximum', () => {
    expect(round(5 - (2.69 - 0.9))).toBe(3.21);
    expect(round((2.69 - 0.9 - 2) * 100)).toBe(-21);
    expect(round((2.69 - 0.9 - 9) * 100)).toBe(-721);
  });
  it('extrinsic value of the 90 call', () => {
    const c = option('call', 90, 30, 0.25);
    expect([round(c.price), round(c.extrinsic)]).toEqual([10.49, 0.49]);
    expect(round(option('put', 90, 30, 0.25).price + 90 * (1 - Math.exp((-0.04 * 30) / 365)))).toBe(0.49);
  });
});

describe('risk and reward modeling', () => {
  const at = (legs: typeof CONDOR, vol: number) => expectation(legs, [{ weight: 1, vol }]);
  it('iron condor by volatility', () => {
    expect([0.15, 0.2, 0.25, 0.3].map((v) => at(CONDOR, v)).map((e) => [pct(e.win, 0), whole(e.averageWin), whole(e.averageLoss), whole(e.ev)])).toEqual([[87, 144, -167, 103], [75, 140, -213, 50], [64, 139, -243, 1], [55, 138, -263, -42]]);
    expect(pct(347 / 500)).toBe(69.4);
    expect(whole(at(CONDOR, 0.22).ev - 10.6)).toBe(19);
  });
  it('fat tails', () => {
    const fat = [CONDOR, STRANGLE].map((l) => expectation(l, FAT_TAILS));
    expect(pct(fat[0]!.sd, 0)).toBe(25);
    expect(fat.map((e) => [pct(e.win, 0), whole(e.ev), whole(e.worstPercent)])).toEqual([[71, 32, -347], [75, 23, -2625]]);
    const bell = at(STRANGLE, 0.25);
    expect([whole(netPremium(STRANGLE)), pct(bell.win, 0), whole(bell.ev), whole(bell.worstPercent)]).toEqual([207, 68, 0, -1444]);
  });
  it('trades needed', () => {
    const e = at(CONDOR, 0.2);
    expect(whole(e.deviation)).toBe(168);
    expect(whole(((2 * e.deviation) / (e.ev - 10.6)) ** 2)).toBe(72);
  });
});

describe('put-selling backtest', () => {
  const market = putMarket();
  const all = sellPuts(market);
  it('calm half and all ten years', () => {
    const row = (r: typeof all) => [pct(r.perYear), pct(r.winRate, 0), pct(r.worst), pct(r.drawdown), round(r.sharpe)];
    expect([row(sellPuts(market, { days: 1260 })), row(all)]).toEqual([[8.2, 92, -4.4, 4.1, 1.56], [6.9, 87, -11.8, 19.4, 0.51]]);
    expect([holdMonths(market), holdMonths(market, 1260)].map((h) => pct(h.perYear))).toEqual([8.7, 15.4]);
    expect(pct(holdMonths(market).drawdown)).toBe(39.9);
    const crash = Math.round(252 * 7.3);
    expect(pct(market.closes[crash + 21]! / market.closes[crash]! - 1, 0)).toBe(-26);
  });
  it('fills, start days and strikes', () => {
    expect([0.1, 0.2].map((fill) => sellPuts(market, { fill })).map((r) => [pct(r.perYear), round(r.sharpe)])).toEqual([[6.1, 0.36], [5.2, 0.21]]);
    const starts = Array.from({ length: 21 }, (_, offset) => sellPuts(market, { offset }));
    expect([0, 4, 10, 20].map((o) => [pct(starts[o]!.perYear), pct(starts[o]!.worst)])).toEqual([[6.9, -11.8], [5.5, -24.1], [4.9, -26.2], [8.3, -10.7]]);
    expect([Math.min(...starts.map((s) => s.perYear)), Math.max(...starts.map((s) => s.perYear))].map((x) => pct(x))).toEqual([4.9, 8.3]);
    expect([1, 0.92].map((strike) => sellPuts(market, { strike })).map((r) => [pct(r.winRate, 0), pct(r.perYear), pct(r.drawdown)])).toEqual([[73, 10.3, 25.7], [98, 4.3, 14.3]]);
  });
});
