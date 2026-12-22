/** Figures quoted in the advanced futures lessons, recalculated from the shared scenarios, order books and rules. */
import { describe, expect, it } from 'vitest';
import { scenarioBars } from '../src/data/chart-scenarios';
import { SCALP_COSTS, scalpWinRate } from '../src/data/data-charts-futures';
import { contract, notional, tickValue } from '../src/data/futures-contracts';
import { autocorrelation, extremeDays, legRisk, rollDemo, rollingVol, SAMPLE_RETURNS, sampleTrades, SPREAD, spreadPath, spreadRisk, walkForward } from '../src/data/futures-testing';
import { BOOKS, FOOTPRINTS, TAPES, TICK } from '../src/data/orderflow';
import { chanceImbalances, slippageTicks } from '../src/data/orderflow-futures';
import { ruleTrades, type RuleId } from '../src/data/strategy-rules';
import { initialBalance, priorDayProfile } from '../src/data/strategy-rules-futures';
import { atr, cumulativeDelta, ema, sma, tpoProfile, volumeProfile, vwap } from '../src/lib/indicators';
import type { Bar } from '../src/lib/marketdata';
import { cumulative, depth, imbalances, stackedImbalances } from '../src/lib/orderflow';
import { bootstrap, tStat } from '../src/lib/resample';
import { mean, stdev, tradeStats } from '../src/lib/risk';

const at = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return (h! * 60 + m! - 570) / 5;
};
/** The small nudge keeps an exact half, such as 62.75, from falling to the lower digit in floating point. */
const round = (n: number, d = 2) => Number((n + 1e-9).toFixed(d));
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

/** Net delta, price change, volume and range between two clock times (the end is exclusive). */
function stretch(name: string, from: string, to: string) {
  const all = scenarioBars(name);
  const cvd = cumulativeDelta(all);
  const [a, z] = [at(from), at(to) - 1];
  const bars = all.slice(a, z + 1);
  return {
    delta: cvd[z]! - (a ? cvd[a - 1]! : 0),
    change: bars.at(-1)!.c - bars[0]!.o,
    avg: Math.round(sum(bars.map((b) => b.v)) / bars.length),
    volume: sum(bars.map((b) => b.v)),
    high: Math.max(...bars.map((b) => b.h)),
    low: Math.min(...bars.map((b) => b.l)),
    close: bars.at(-1)!.c,
  };
}
const range = (bars: Bar[]) => [Math.max(...bars.map((b) => b.h)), Math.min(...bars.map((b) => b.l))];
const trades = (rule: RuleId, scenario: string) => ruleTrades(rule, scenario).map((t) => [t.side, t.entry, t.entryPrice, t.stop, t.exit, t.exitPrice, t.reason, round(t.r)]);

describe('order flow analysis and failed breakouts', () => {
  const s = 'futures-failed-break-5m';
  it('four stages of the session', () => {
    expect(stretch(s, '9:30', '11:20')).toMatchObject({ delta: 15702, change: 12.25 });
    expect(stretch(s, '11:20', '11:40')).toMatchObject({ delta: 26917, change: 4.75, avg: 33577, high: 6024 });
    expect(stretch(s, '11:40', '12:05')).toMatchObject({ delta: -29191, change: -7.5 });
    expect(stretch(s, '12:05', '16:00')).toMatchObject({ delta: -31677, change: -14.25, close: 6001.5 });
    expect([15702 / 12.25, 26917 / 4.75, 29191 / 7.5, 31677 / 14.25].map((x) => round(10_000 / x, 1))).toEqual([7.8, 1.8, 2.6, 4.5]);
  });
  it('first close back below in both sessions', () => {
    expect(stretch(s, '11:50', '11:55')).toMatchObject({ delta: -9080, close: 6018.75 });
    const h = 'futures-break-holds-5m';
    expect(stretch(h, '11:15', '11:35')).toMatchObject({ delta: 7575, change: 3.25, avg: 26152, high: 6023.5 });
    expect(round((3.25 / 7575) * 10_000, 1)).toBe(4.3);
    expect(stretch(h, '11:45', '11:50')).toMatchObject({ delta: -265, close: 6019.75 });
    expect(scenarioBars(h).at(-1)!.c).toBe(6035.5);
  });
  it('one rule on both', () => {
    expect(trades('failed-break-high', s)).toEqual([[-1, at('11:55'), 6018.75, 6024.25, at('13:20'), 6007.75, 'target', 2]]);
    expect(trades('failed-break-high', 'futures-break-holds-5m')).toEqual([[-1, at('11:50'), 6020, 6023.75, at('12:15'), 6023.75, 'stop', -1]]);
    const cost = 2.55 / 20;
    expect(round((1 + cost) / 3, 2)).toBe(0.38);
  });
});

describe('auction market theory and market structure', () => {
  const week = scenarioBars('futures-week-30m');
  const day = (d: number) => week.slice(d * 13, d * 13 + 13);
  it('daily table', () => {
    const rows = [0, 1, 2, 3, 4].map((d) => {
      const b = day(d);
      const p = volumeProfile(b, 1);
      return [...range(b), b.at(-1)!.c, p.val, p.vah, p.poc, sum(b.map((x) => x.v))];
    });
    expect(rows).toEqual([
      [6007.25, 5989.75, 5995.75, 5993, 5999, 5996, 1077250],
      [6010.5, 5992.5, 6000.5, 5995, 6003, 6001, 1047593],
      [6006.75, 5984.75, 6005.75, 5992, 6004, 6002, 1096607],
      [6044.25, 6002, 6042.75, 6002, 6033, 6008, 1540088],
      [6049, 6035, 6040.25, 6040, 6046, 6042, 969940],
    ]);
    expect(round(1540088 / mean(rows.slice(0, 3).map((r) => r[6]!)), 2)).toBe(1.43);
  });
  it('Thursday breaks out in the 11:30 bar and stays above', () => {
    expect(week[43]!.c).toBe(6014.5);
    expect(Math.max(...week.slice(0, 43).map((b) => b.h))).toBe(6010.5);
    expect(Math.min(...week.slice(44).map((b) => b.l))).toBeGreaterThan(6010.5);
  });
  it('profiles for other periods, and the thin area', () => {
    const three = volumeProfile(week.slice(0, 39), 1);
    expect([three.val, three.vah, three.poc]).toEqual([5994, 6003, 5996]);
    const all = volumeProfile(week, 1);
    expect([all.val, all.vah, all.poc]).toEqual([5985, 6026, 5996]);
    const v = (p: number) => Math.round(all.rows.find((r) => r.price === p)!.volume / 1000);
    expect([6020, 6021, 6022, 6023, 6042, 5996].map(v)).toEqual([9, 9, 9, 9, 187, 270]);
    expect(week[45]!.l).toBeLessThan(6020);
    expect(week[45]!.h).toBeGreaterThan(6023);
  });
});

describe('liquidity concepts', () => {
  it('slippage from the books', () => {
    const on = BOOKS.overnight!.levels;
    const day = BOOKS.rth!.levels;
    expect([50, 100, 250].map((q) => round(slippageTicks(on, q)))).toEqual([0.38, 0.94, 2.62]);
    expect([100, 231, 500, 1000].map((q) => round(slippageTicks(day, q)))).toEqual([0, 0, 0.54, 1.41]);
    expect(round(slippageTicks(on, 100) * tickValue(contract('ES')))).toBe(11.75);
    expect(depth(day, 'ask')).toBe(1922);
  });
  it('the large bid', () => {
    const others = BOOKS['large-bid']!.levels.map((l) => l.bid ?? l.ask!).filter((n) => n !== 1850);
    expect([Math.min(...others), Math.max(...others)]).toEqual([241, 402]);
  });
});

describe('absorption, exhaustion and imbalances', () => {
  it('absorption session', () => {
    const s = 'futures-absorption-5m';
    expect(stretch(s, '9:30', '11:00')).toMatchObject({ delta: -34964, change: -10.5 });
    expect(stretch(s, '11:20', '12:50')).toMatchObject({ delta: -110635, change: -2, volume: 420747, low: 5990.25 });
    expect(stretch(s, '12:50', '13:50')).toMatchObject({ delta: 13092, change: 9 });
    const b = scenarioBars(s);
    expect(['11:35', '12:10', '12:45'].map((t) => b[at(t)]!.l)).toEqual([5990.5, 5990.75, 5990.25]);
  });
  it('absorption footprints and the iceberg tape', () => {
    const f = FOOTPRINTS.absorption!;
    expect(f.map((b) => b.delta)).toEqual([-901, -1102, -1063, 260, 685]);
    expect(sum(f.slice(1, 4).map((b) => b.cells.find((c) => c.price === 5990)!.bid))).toBe(2082);
    const g = FOOTPRINTS['absorption-fails']!;
    expect(g.slice(0, 3).map((b) => b.cells.find((c) => c.price === 5995)!.bid)).toEqual([640, 905, 388]);
    expect((g[2]!.o - g[2]!.c) / TICK).toBe(6);
    expect(imbalances(g[2]!, TICK, 3).filter((x) => x.side === 'sell')).toHaveLength(6);
    const sold = TAPES.iceberg!.filter((t) => t.side === 'sell');
    expect(sold.every((t) => t.price === 5990)).toBe(true);
    expect(sum(sold.map((t) => t.size))).toBe(530);
  });
  it('three pushes', () => {
    const s = 'futures-three-pushes-5m';
    const p = [stretch(s, '9:30', '10:45'), stretch(s, '11:15', '12:10'), stretch(s, '12:45', '13:35')];
    expect(p.map((x) => [x.high, x.avg, x.delta])).toEqual([[6012.75, 29800, 71122], [6016, 16214, 15975], [6018.75, 9960, 3269]]);
    expect(p.map((x) => Math.round((x.delta / x.volume) * 100))).toEqual([16, 9, 3]);
    expect(stretch(s, '13:35', '14:35').delta).toBe(-32215);
    const b = scenarioBars(s);
    const first = b.findIndex((x, i) => i > at('13:30') && x.c < 6010.5);
    expect([first, b[first]!.c]).toEqual([at('14:20'), 6010.25]);
  });
  it('exhaustion and stacked footprints', () => {
    const e = FOOTPRINTS.exhaustion!;
    expect(e.map((b) => [b.volume, b.delta])).toEqual([[1997, 827], [897, 241], [328, 46], [1064, -482]]);
    expect(e[2]!.cells[0]).toEqual({ price: 6018.75, bid: 0, ask: 7 });
    expect(stackedImbalances(imbalances(e[3]!, TICK, 3), TICK, 3)).toMatchObject([{ side: 'sell' }]);
    const s = FOOTPRINTS.stacked!;
    expect(s.map((b) => b.delta)).toEqual([-19, 976, -149, 581]);
    expect(cumulative(s.map((b) => b.delta)).at(-1)).toBe(1389);
    expect(imbalances(s[1]!, TICK, 3).map((x) => [x.price, round(x.ratio, 1)])).toEqual([[6005.25, 4.3], [6005, 5], [6004.75, 4], [6004.5, 3.2]]);
  });
  it('imbalances by chance', () => {
    const c = [5, 10, 20, 40].map((n) => chanceImbalances(n));
    expect(c.map((x) => round(x.rate * 100, 1))).toEqual([27.3, 10.1, 1.7, 0.1]);
    expect(c.map((x) => round(x.stacked * 100, 1))).toEqual([5.1, 0.6, 0, 0]);
  });
});

describe('delta divergence', () => {
  it('the divergence that turned', () => {
    const b = scenarioBars('futures-cvd-bull-5m');
    const c = cumulativeDelta(b);
    expect([b[at('11:15')]!.l, c[at('11:15')], b[at('13:05')]!.l, c[at('13:05')]]).toEqual([5988.75, -83423, 5987, -72670]);
    expect([stretch('futures-cvd-bull-5m', '9:30', '11:15').avg, stretch('futures-cvd-bull-5m', '12:30', '13:10').avg]).toEqual([27400, 13939]);
    const low = at('13:05');
    expect(Math.max(...b.slice(low, at('14:00')).slice(0, 10).map((x) => x.h))).toBe(5992.5);
    const go = b.findIndex((x, i) => i > low && x.c > 5992.5);
    expect([go, b[go]!.c, b[go + 1]!.o, b.at(-1)!.c]).toEqual([at('14:05'), 5992.75, 5992.75, 6002.75]);
    expect(Math.min(...b.slice(go + 1).map((x) => x.l))).toBeGreaterThan(5986.75);
    expect(round((6002.75 - 5992.75) / (5992.75 - 5986.75), 1)).toBe(1.7);
  });
  it('the divergence that lasted all day', () => {
    const b = scenarioBars('futures-cvd-persist-5m');
    const c = cumulativeDelta(b);
    expect(['10:30', '11:40', '14:15', '15:55'].map((t) => [b[at(t)]!.h, c[at(t)]])).toEqual([[6009.5, 53956], [6012.5, 47736], [6021.5, 22443], [6026.25, 13995]]);
    expect(Math.max(...c)).toBe(53956);
    expect(b[at('11:40')]!.c - Math.min(...b.slice(at('11:45')).map((x) => x.l))).toBe(3);
  });
});

describe('institutional participation', () => {
  it('a volume schedule', () => {
    const b = scenarioBars('futures-ib-5m');
    const total = sum(b.map((x) => x.v));
    expect(total).toBe(1446325);
    const share = (t: string) => sum(b.slice(at(t), at(t) + 6).map((x) => x.v)) / total;
    expect(['9:30', '10:00', '10:30', '12:30', '15:30'].map((t) => [round(share(t) * 100, 1), Math.round(share(t) * 4000)])).toEqual([[14.8, 591], [11.4, 455], [11.2, 447], [4.2, 168], [8.7, 348]]);
    expect([b[0]!.o, round(vwap(b).vwap.at(-1)!)]).toEqual([6013.25, 6021.14]);
  });
});

describe('profile strategies', () => {
  it('return to value', () => {
    const b = scenarioBars('futures-two-day-5m');
    const p = priorDayProfile(b);
    expect([p.val, p.vah, p.poc, b[78]!.o]).toEqual([5987, 5997, 5989, 6000]);
    expect(trades('value-rotation', 'futures-two-day-5m')).toEqual([[-1, 78 + at('11:30'), 5996.5, 6008.25, 78 + at('13:45'), 5987, 'target', 0.81]]);
    expect(round(1 / 1.81)).toBe(0.55);
  });
  it('trend day and balanced day', () => {
    const shape = (name: string) => {
      const b = scenarioBars(name);
      const periods = Array.from({ length: 13 }, (_, i) => b.slice(i * 6, i * 6 + 6));
      const t = tpoProfile(periods, 2);
      const v = vwap(b).vwap;
      const ib = initialBalance(b);
      return { ib: [ib.low, ib.high], range: range(b), va: [t.val, t.vah], most: Math.max(...t.rows.map((r) => r.letters.length)), below: b.filter((x, i) => x.c < v[i]!).length };
    };
    expect(shape('futures-trend-day-5m')).toEqual({ ib: [6002, 6009.75], range: [6038, 6002], va: [6012, 6034], most: 4, below: 1 });
    expect(shape('balanced-5m')).toEqual({ ib: [5195.75, 5206], range: [5209, 5193.5], va: [5198, 5206], most: 10, below: 33 });
  });
  it('the initial balance rule over ten sessions', () => {
    const names = ['trend-day', '', 'ib', 'failed-break', 'break-holds', 'three-pushes', 'absorption', 'delta', 'cvd-bull', 'cvd-persist'].map((n) => (n ? `futures-${n}-5m` : 'balanced-5m'));
    const r = names.map((n) => ruleTrades('ib-break', n).map((t) => t.r));
    expect(r.map((x) => x.map((y) => round(y)))).toEqual([[5.83], [-1, -1], [1.67], [-1, 1], [8.9], [-1], [-1], [-1], [-1], [2.71]]);
    const all = r.flat();
    expect([all.length, all.filter((x) => x > 0).length, round(sum(all))]).toEqual([12, 5, 13.11]);
    expect(round(sum([...all].sort((a, b) => a - b).slice(0, -2)))).toBe(-1.62);
  });
});

describe('scalping, day and swing trading', () => {
  it('break-even win rates', () => {
    const row = (n: number) => [SCALP_COSTS.esFees, SCALP_COSTS.esSlip, SCALP_COSTS.mesSlip].map((c) => round(scalpWinRate(n, c) * 100, 1));
    expect([row(4), row(8), row(20)]).toEqual([[54.5, 67, 75.5], [52.3, 58.5, 62.8], [50.9, 53.4, 55.1]]);
    expect(round((12 + SCALP_COSTS.esSlip) / 16, 3)).toBe(0.835);
  });
  it('the swing rule', () => {
    const b = scenarioBars('futures-daily');
    const c = b.map((x) => x.c);
    expect([c[66], round(atr(b, 14)[66]!, 1), round(ema(c, 20)[66]!, 1), round(sma(c, 50)[66]!, 1)]).toEqual([5861.25, 43, 5844.7, 5790.4]);
    expect(trades('futures-swing', 'futures-daily')).toEqual([[1, 67, 5863, 5775.25, 79, 5780.25, 'stop', -0.94], [1, 83, 5851, 5765.25, 139, 6101.5, 'end', 2.92]]);
  });
});

describe('spread trading', () => {
  it('equal sides and their risk', () => {
    expect([SPREAD.long.contracts * notional('MNQ', 21_000), SPREAD.short.contracts * notional('MES', 6000)]).toEqual([210_000, 210_000]);
    expect([legRisk(SPREAD.long), legRisk(SPREAD.short)].map(Math.round)).toEqual([2910, 2117]);
    expect([0.92, 0.7, 0.5].map((c) => Math.round(spreadRisk(c)))).toEqual([1271, 2080, 2606]);
  });
  it('the sixty-day path', () => {
    const p = spreadPath({ seed: 23 });
    expect([p.long[60]!, p.short[60]!, p.pair[60]!, Math.max(...p.pair), Math.min(...p.pair)].map((x) => Math.round(x) + 0)).toEqual([30178, -25633, 4544, 12865, 0]);
  });
});

describe('hedging', () => {
  it('portfolio hedge', () => {
    expect(round((430_000 * 1.1) / notional('ES', 6000))).toBe(1.58);
    const short = notional('ES', 6000) + 6 * notional('MES', 6000);
    expect(short).toBe(480_000);
    expect([0.08 * short - 430_000 * 0.08 * 1.1, 0.08 * short - 430_000 * 0.08 * 1.3].map(Math.round)).toEqual([560, -6320]);
  });
});

describe('quantitative analysis', () => {
  const r = SAMPLE_RETURNS.returns;
  it('fat tails, clusters and memory', () => {
    expect(round(stdev(r) * Math.sqrt(252) * 100, 1)).toBe(17);
    expect([3, 4].map((k) => extremeDays(r, k))).toEqual([29, 7]);
    const v = rollingVol(r, 20).filter((x): x is number => x != null);
    expect([Math.min(...v), Math.max(...v)].map((x) => round(x * 100, 1))).toEqual([5.8, 49.3]);
    expect([1, 5, 20].map((l) => round(autocorrelation(r, l)))).toEqual([-0.01, 0.01, 0.03]);
    expect([1, 5, 20].map((l) => round(autocorrelation(r.map(Math.abs), l)))).toEqual([0.19, 0.25, 0.19]);
  });
  it('evidence and sizing', () => {
    expect([0.3, 0.5, 1, 2].map((s) => Math.round((2 / s) ** 2))).toEqual([44, 16, 4, 1]);
    expect(round(1 - 0.95 ** 20)).toBe(0.64);
    const day = (vol: number) => (notional('MES', 6000) * vol) / Math.sqrt(252);
    expect([0.1, 0.16, 0.35].map((v) => [Math.round(day(v)), Math.floor(1000 / day(v))])).toEqual([[189, 5], [302, 3], [661, 1]]);
  });
});

describe('backtesting and statistical validation', () => {
  it('rolls', () => {
    const d = rollDemo();
    expect([d.raw[0]!, d.raw.at(-1)!, d.adjusted[0]!, d.adjusted.at(-1)!].map((x) => round(x))).toEqual([70.55, 70.76, 76.6, 70.76]);
    expect(d.rolls).toHaveLength(11);
  });
  it('walk-forward windows', () => {
    const w = walkForward();
    expect(w.windows.map((x) => [x.fast, x.slow, round(x.inSample), round(x.outOfSample)])).toEqual([
      [20, 120, 0.76, 1.75], [40, 60, 1.28, 0.45], [40, 60, 1.36, -0.05], [40, 120, 1.38, -0.8],
      [10, 200, 0.77, 1], [10, 200, 0.95, -0.41], [10, 200, 0.21, 0.28], [40, 90, 0.63, 2.26],
    ]);
    expect([mean(w.windows.map((x) => x.inSample)), mean(w.windows.map((x) => x.outOfSample))].map((x) => round(x))).toEqual([0.92, 0.56]);
    expect([round(w.combined.sharpe), round(w.combined.annualReturn * 100, 0), round(w.combined.maxDrawdown * 100, 0)]).toEqual([0.55, 8, 39]);
  });
  it('resampled trades', () => {
    const t = sampleTrades(60, 5);
    const s = tradeStats(t);
    expect([s.wins, round(s.avgWin), round(s.avgLoss), round(s.expectancy), round(s.maxDrawdownR, 1), round(tStat(t), 1)]).toEqual([26, 1.92, 1.05, 0.24, 7.3, 1.2]);
    const b = bootstrap(t);
    expect([b.average.low, b.average.median, b.average.high].map((x) => round(x))).toEqual([-0.09, 0.24, 0.57]);
    expect([round(b.lossShare * 100, 0), round(b.drawdown.median, 1), round(b.drawdown.high, 1)]).toEqual([12, 7.7, 15.5]);
    const more = bootstrap(sampleTrades(300, 5));
    expect([round(more.average.low), round(more.average.high)]).toEqual([0.07, 0.35]);
    expect(more.lossShare).toBeLessThan(0.01);
  });
});
