/** Figures quoted in the advanced stock lessons, recalculated from the same data and simulations. */
import { describe, expect, it } from 'vitest';
import { BALANCE, CASH_FLOW, INCOME } from '../src/data/example-company';
import {
  accrualRatio, afterStockPay, baseCase, BREADTH, breadthMarket, buyLosers, CAPITAL, cleanEps, companies, correlationSample, costOfCapital, executionSlices, HEDGE,
  hedgeOutcome, holdAll, HOLDINGS, impactCost, inverseFundDrift, largest, quarter, QUARTERS, relativeStrength, returnOnCapital, rotate, runSystem, scenarioValues, sectorReturns,
  systemMarket, terminalCheck, valueByGrowthYears, yearly,
} from '../src/data/stocks-advanced';
import { betaOf, equalPortfolioVol, factorCorrelation, hedgedVol, hedgeNotional, inverseVolWeights, portfolioVol, riskShares, stockSize } from '../src/lib/portfolio';
import { mean } from '../src/lib/risk';

const round = (n: number, d = 2) => Number((n + Math.sign(n) * 1e-9).toFixed(d));
const pct = (n: number, d = 1) => round(n * 100, d);
const returns = (s: number[]) => s.slice(1).map((x, i) => x / s[i]! - 1);

describe('institutional ownership', () => {
  it('shares of the company and of the float', () => {
    expect([31.7 / 49.5, 31.7 / 40.6, 1.5 / 30.2, 1.5e6 / (450_000 * 63), 2.97 / 49.5].map((x) => pct(x))).toEqual([64, 78.1, 5, 5.3, 6]);
    expect(2_970_000 / (0.15 * 450_000)).toBe(44);
    expect((Date.UTC(2026, 10, 14) - Date.UTC(2026, 6, 1)) / 86_400_000).toBe(136);
  });
});

describe('sector rotation', () => {
  it('one market with persistence and one without', () => {
    const a = rotate(sectorReturns(0.9));
    const b = rotate(sectorReturns(0));
    expect([a.rotation, a.equalMix, b.rotation, b.equalMix].map((x) => pct(x))).toEqual([8.7, 3.3, 2.3, 4.8]);
    expect([a.equity, a.mix, b.equity, b.mix].map((e) => round(e.at(-1)! * 10, 1))).toEqual([33.5, 15.9, 13.9, 19.7]);
    expect(a.years).toBe(14.5);
    expect(round(b.turnover, 1)).toBe(4.2);
    expect(pct(a.drawdown, 0)).toBe(33);
    expect(a.equity[120]!).toBeLessThan(a.equity[48]!);
  });
  it('one hundred markets of each kind', () => {
    const wins = (p: number) => Array.from({ length: 100 }, (_, i) => rotate(sectorReturns(p, i + 1))).filter((r) => r.rotation > r.equalMix).length;
    expect([wins(0.9), wins(0)]).toEqual([99, 15]);
  });
});

describe('market breadth', () => {
  const b = breadthMarket();
  it('ten stocks by hand', () => {
    expect(round(0.3 * 2 + 0.2 * 1.5 - 0.5, 2)).toBe(0.4);
    expect(round((2 + 1.5 - 8) / 10, 2)).toBe(-0.45);
  });
  it('a new high that most stocks do not confirm', () => {
    const first = Math.max(...b.weighted.slice(0, 100));
    expect([round(first, 1), round(b.weighted[152]!, 1), b.weighted.indexOf(Math.max(...b.weighted))]).toEqual([112.3, 112.6, 152]);
    expect([Math.max(...b.adLine), b.adLine.indexOf(Math.max(...b.adLine)), b.adLine[152], b.adLine[130]]).toEqual([316, 81, -96, -436]);
    expect(pct(b.equal[152]! / Math.max(...b.equal) - 1)).toBe(-6.5);
    expect([b.above50[80], b.above50[120], b.above50[152]]).toEqual([82, 8, 72]);
    const late = b.weighted.slice(BREADTH.turn);
    expect(BREADTH.turn + late.indexOf(Math.min(...late))).toBe(130);
  });
  it('the second half', () => {
    const c = b.change(80, 160);
    expect(pct(b.weighted[160]! / b.weighted[80]! - 1)).toBe(1.1);
    expect(c.filter((x) => x > 0).length).toBe(28);
    expect(pct([...c].sort((x, y) => x - y)[50]!)).toBe(-8.1);
  });
});

describe('relative strength', () => {
  const r = relativeStrength();
  it('moves in both stages', () => {
    const row = (s: number[]) => [pct(r.move(s, 0, 84)), pct(r.move(s, 84, 126)), pct(r.move(s, 0, 126))];
    expect(row(r.index)).toEqual([8.8, -12.7, -5]);
    expect(row(r.amplifier)).toEqual([22, -21.1, -3.7]);
    expect(row(r.leader)).toEqual([29.9, -10.3, 16.5]);
    expect([r.rsAmplifier[84]!, r.rsAmplifier[126]!, r.rsLeader[84]!, r.rsLeader[126]!].map((x) => round(x, 0))).toEqual([112, 101, 119, 123]);
  });
  it('what beta explains', () => {
    const [a, l] = [betaOf(returns(r.amplifier), returns(r.index)), betaOf(returns(r.leader), returns(r.index))];
    expect([round(a), round(l)]).toEqual([1.76, 0.78]);
    expect([round(1.76 * 8.8, 1), round(0.78 * 8.8, 1), round(22 - 15.5, 1), round(29.9 - 6.9, 1)]).toEqual([15.5, 6.9, 6.5, 23]);
  });
});

describe('correlation', () => {
  it('nine stocks in a calm and a rough market', () => {
    const [calm, rough] = [correlationSample(0.12), correlationSample(0.4)];
    expect([calm.sameIndustry, calm.otherIndustry, calm.all].map((x) => round(x))).toEqual([0.53, 0.24, 0.31]);
    expect([rough.sameIndustry, rough.otherIndustry, rough.all].map((x) => round(x))).toEqual([0.84, 0.73, 0.76]);
    const pick = [0, 1, 3, 4, 6];
    expect(pick.map((i) => pick.map((j) => round(calm.matrix[i]![j]!)))).toEqual([
      [1, 0.42, 0.23, 0.22, 0.24], [0.42, 1, 0.33, 0.3, 0.25], [0.23, 0.33, 1, 0.53, 0.22], [0.22, 0.3, 0.53, 1, 0.18], [0.24, 0.25, 0.22, 0.18, 1],
    ]);
  });
  it('the shared factor and the limit of diversification', () => {
    expect([0.12, 0.2, 0.4].map((m) => round(factorCorrelation(m, 0.25)))).toEqual([0.19, 0.39, 0.72]);
    expect([5, 20, 50].map((n) => [0.1, 0.3, 0.6].map((c) => pct(equalPortfolioVol(n, 0.35, c))))).toEqual([[18.5, 23.2, 28.9], [13.3, 20.3, 27.6], [12, 19.6, 27.3]]);
    expect([0.1, 0.3, 0.6].map((c) => pct(0.35 * Math.sqrt(c)))).toEqual([11.1, 19.2, 27.1]);
  });
});

describe('advanced valuation', () => {
  it('cost of capital', () => {
    const c = costOfCapital();
    expect([c.costOfEquity, c.costOfDebt, c.equityShare, c.wacc].map((x) => pct(x))).toEqual([9.5, 4.4, 90.8, 9]);
    expect(pct(costOfCapital({ ...CAPITAL, beta: 1.3 }).wacc)).toBe(9.9);
    expect(pct(costOfCapital({ ...CAPITAL, premium: 0.045 }).wacc)).toBe(8.5);
  });
  it('return on capital and the growth it supports', () => {
    const r = returnOnCapital();
    expect([round(r.profit, 1), r.capital, pct(r.roic)]).toEqual([107.2, 520, 20.6]);
    const y = INCOME[2]!;
    const workingCapital = CASH_FLOW.netIncome + y.depreciationAmortization + CASH_FLOW.stockCompensation - 126.8;
    expect(round(workingCapital, 1)).toBe(15);
    const reinvested = (52 - y.depreciationAmortization + workingCapital) / r.profit;
    expect([pct(reinvested), pct(reinvested * r.roic), pct(0.1 / r.roic), round((0.1 / r.roic) * r.profit, 0)]).toEqual([32.6, 6.7, 48.5, 52]);
  });
  it('scenarios and checks', () => {
    const s = scenarioValues();
    expect([...s.rows.map((r) => round(r.value)), round(s.expected)]).toEqual([20.55, 32.97, 47.81, 32.21]);
    expect(pct(baseCase().terminalShare, 0)).toBe(78);
    const t = terminalCheck();
    expect([round(t.ebitda, 0), round(t.implied, 1), round(t.today, 1)]).toEqual([267, 7.7, 12.4]);
    expect(round((baseCase().forecastPresentValue + (t.today * t.ebitda) / 1.09 ** 5 - 80) / 50, 0)).toBe(49);
    expect(round(afterStockPay().perShare)).toBe(28.44);
    expect([1, 5, 9, 15].map((n) => round(valueByGrowthYears(n), 0))).toEqual([26, 33, 40, 52]);
    expect(valueByGrowthYears(8)).toBeLessThan(40);
    expect(valueByGrowthYears(9)).toBeGreaterThan(40);
  });
});

describe('earnings analysis', () => {
  const [ago, est, act] = [quarter(QUARTERS.yearAgo), quarter(QUARTERS.estimate), quarter(QUARTERS.actual)];
  it('the quarter in the table', () => {
    expect([ago, est, act].map((q) => [pct(q.grossMargin), round(q.operatingIncome, 1), pct(q.operatingMargin), round(q.eps)])).toEqual([[41.5, 28, 12.2, 0.41], [42.5, 35.5, 13.9, 0.54], [41.2, 33.5, 12.8, 0.57]]);
    expect([pct(262 / 230 - 1), pct(262 / 255 - 1)]).toEqual([13.9, 2.7]);
  });
  it('where the beat came from', () => {
    const taxed = quarter({ ...QUARTERS.actual, shares: 50 }).eps;
    expect([est.eps, cleanEps() - est.eps, taxed - cleanEps(), act.eps - taxed, act.eps, cleanEps()].map((x) => round(x, 3))).toEqual([0.536, -0.032, 0.05, 0.011, 0.566, 0.504]);
  });
  it('accruals and receivables', () => {
    expect(pct(accrualRatio())).toBe(-3.5);
    const total = (b: (typeof BALANCE)[number]) => b.cash + b.receivables + b.inventory + b.otherCurrentAssets + b.propertyPlantEquipment + b.goodwillIntangibles;
    expect(mean(BALANCE.map(total))).toBe(760);
    expect([pct(150 / 118 - 1), round((118 / 230) * 91, 1), round((150 / 262) * 91, 1)]).toEqual([27.1, 46.7, 52.1]);
  });
});

describe('portfolio construction', () => {
  const { vols, corr } = HOLDINGS;
  const conviction = [0.35, 0.3, 0.2, 0.1, 0.05];
  const equal = Array<number>(5).fill(0.2);
  const inverse = inverseVolWeights(vols);
  it('volatility of three weightings', () => {
    expect([conviction, equal, inverse].map((w) => pct(portfolioVol(w, vols, corr)))).toEqual([27, 20, 16.1]);
    expect(inverse.map((w) => pct(w))).toEqual([14, 10.9, 17.5, 27.2, 30.6]);
    expect(pct(mean(vols))).toBe(28.4);
  });
  it('risk shares', () => {
    expect(riskShares(conviction, vols, corr).map((x) => pct(x))).toEqual([40, 44.6, 12.7, 2, 0.7]);
    expect(riskShares(equal, vols, corr).map((x) => pct(x))).toEqual([28.6, 37.6, 19, 8.3, 6.3]);
    const inv = riskShares(inverse, vols, corr).map((x) => pct(x, 0));
    expect([Math.min(...inv), Math.max(...inv)]).toEqual([17, 22]);
  });
});

describe('hedging a stock portfolio', () => {
  it('sizes', () => {
    expect(round(hedgeNotional(HEDGE.value, HEDGE.beta), 0)).toBe(287_500);
    expect(round(hedgeNotional(HEDGE.value, HEDGE.beta, HEDGE.target), 0)).toBe(137_500);
    expect(round((287_500 - HEDGE.contracts * HEDGE.perPoint * HEDGE.index) / HEDGE.value)).toBe(0.55);
  });
  it('outcomes', () => {
    const row = (...a: Parameters<typeof hedgeOutcome>) => Object.values(hedgeOutcome(...a)).map((x) => Math.round(x));
    expect(row(-0.15)).toEqual([-43_125, -20_700, -20_625]);
    expect(row(0.1)).toEqual([28_750, 13_800, 13_750]);
    expect(row(-0.1, 0.04)).toEqual([-18_750, -9000, -3750]);
    expect(row(-0.1, -0.04)).toEqual([-38_750, -18_600, -23_750]);
    expect([row(-0.15, 0, 1.4)[0], row(-0.15, 0, 1.4)[2]]).toEqual([-52_500, -30_000]);
  });
  it('what is left, and the daily reset', () => {
    expect([0.95, 0.9, 0.85, 0.7].map((c) => pct(hedgedVol(0.2, c)))).toEqual([6.2, 8.7, 10.5, 14.3]);
    expect(pct(inverseFundDrift(0.03, 10))).toBe(-1.8);
    expect(pct(0.03 / 0.97, 2)).toBe(3.09);
  });
});

describe('position sizing for stock traders', () => {
  it('four stocks, four different limits', () => {
    const rules = { account: 50_000, riskPct: 0.01, maxWeight: 0.15, maxVolumeShare: 0.01, maxGapLoss: 0.02 };
    const size = (price: number, stop: number, averageVolume: number, gap: number) => stockSize({ ...rules, price, stop, averageVolume, gap });
    expect(size(80, 76, 3_000_000, 0.12)).toEqual({ limits: { risk: 125, weight: 93, liquidity: 30_000, gap: 104 }, shares: 93, binding: 'weight' });
    expect(size(40, 34, 900_000, 0.25)).toEqual({ limits: { risk: 83, weight: 187, liquidity: 9000, gap: 100 }, shares: 83, binding: 'risk' });
    expect(size(6, 5.4, 40_000, 0.3)).toEqual({ limits: { risk: 833, weight: 1250, liquidity: 400, gap: 555 }, shares: 400, binding: 'liquidity' });
    expect(size(25, 23, 600_000, 0.6)).toEqual({ limits: { risk: 250, weight: 300, liquidity: 6000, gap: 66 }, shares: 66, binding: 'gap' });
  });
});

describe('algorithmic trading', () => {
  it('slices', () => {
    const s = executionSlices();
    expect(round(s.reduce((a, x) => a + x.vwap, 0), 0)).toBe(120_000);
    expect([0, 6, 12].map((i) => [s[i]!.start / 60, Math.round(s[i]!.volume), Math.round(s[i]!.twap), pct(s[i]!.twapShare), Math.round(s[i]!.vwap), pct(s[i]!.vwapShare)])).toEqual([
      [9.5, 336_000, 9231, 2.7, 16_800, 5], [12.5, 120_000, 9231, 7.7, 6000, 5], [15.5, 336_000, 9231, 2.7, 16_800, 5],
    ]);
  });
  it('impact, checked against an example in the paper', () => {
    const cost = (size: number, days: number) => impactCost({ size, days, dailyVol: 0.02, sharesPerVolume: 250 }).cost;
    expect([0.001, 0.01, 0.05, 0.1, 0.2].map((q) => [pct(cost(q, 1), 3), pct(cost(q, 0.2), 3)])).toEqual([[0.006, 0.013], [0.03, 0.06], [0.109, 0.186], [0.196, 0.312], [0.358, 0.534]]);
    // IBM, 10% of a day's volume traded in a tenth of a day: about 32 basis points.
    expect(round(impactCost({ size: 0.1, days: 0.1, dailyVol: 0.0157, sharesPerVolume: 263 }).cost * 10_000, 0)).toBe(32);
  });
});

describe('backtesting stocks', () => {
  const all = companies();
  const left = all.filter((c) => !c.failed);
  it('survivorship', () => {
    expect(all.length - left.length).toBe(33);
    expect([buyLosers(left), buyLosers(all), holdAll(left), holdAll(all)].map((e) => pct(yearly(e)))).toEqual([10.7, 4.5, 9.6, 6.7]);
    expect([buyLosers(left), buyLosers(all), holdAll(all)].map((e) => round(e.at(-1)! * 10, 1))).toEqual([24.9, 14.9, 19]);
  });
  it('the largest companies then and now', () => {
    const [start, end] = [largest(all, 'start'), largest(all, 'end')];
    expect([pct(yearly(holdAll(start))), pct(yearly(holdAll(end)))]).toEqual([9.3, 36.5]);
    expect(start.filter((c) => end.includes(c)).length).toBe(11);
  });
  it('dividends', () => {
    expect([Math.round(10_000 * 1.05 ** 10), Math.round(10_000 * 1.07 ** 10)]).toEqual([16_289, 19_672]);
  });
});

describe('trading systems', () => {
  const market = systemMarket();
  const base = runSystem(market);
  it('the run in the chart', () => {
    expect([base.system.perYear, base.index.perYear, base.system.vol, base.index.vol, base.system.drawdown, base.index.drawdown].map((x) => pct(x))).toEqual([7.2, 7.2, 9.4, 15.1, 15.6, 38.6]);
    expect([base.stats.trades, pct(base.stats.winRate), round(base.stats.avgWin), round(base.stats.avgLoss), round(base.stats.expectancy), Math.round(base.averageDays), pct(base.exposure, 0)]).toEqual([457, 39.6, 1.76, 0.72, 0.26, 35, 51]);
    const sorted = [...base.results].sort((a, b) => b - a);
    const sum = (xs: number[]) => Math.round(xs.reduce((a, b) => a + b, 0));
    expect([sum(sorted.slice(0, 46)), sum(sorted)]).toEqual([212, 120]);
    const peak = base.hold.indexOf(Math.max(...base.hold));
    expect(Math.round((base.hold[peak]! - base.equity[peak]! / base.equity[0]!) * 10)).toBe(5);
  });
  it('one change at a time', () => {
    const run = (o: Parameters<typeof runSystem>[1]) => {
      const r = runSystem(market, o).system;
      return [pct(r.perYear), pct(r.drawdown)];
    };
    expect([{ useFilter: false }, { cost: 0.003 }, { risk: 0.01 }, { risk: 0.0025 }, { entry: 50 }, { entry: 200 }, { maxPerSector: 12 }].map(run)).toEqual([[6.3, 18.9], [5.7, 16.9], [9.4, 18.1], [3.7, 8.3], [7, 15.9], [6.6, 15.1], [9.6, 15.6]]);
  });
  it('the sector limit in a second market', () => {
    const second = systemMarket(1);
    expect([{}, { maxPerSector: 12 }].map((o) => runSystem(second, o).system).map((r) => [pct(r.perYear), pct(r.drawdown)])).toEqual([[5.1, 17.6], [3.3, 20.1]]);
  });
  it.each([
    [true, [7.5, 7.6, 18.6, 42.2, 18]],
    [false, [3.2, 8.2, 21.5, 32.2, 5]],
  ] as const)('forty markets, trends: %s', { timeout: 30_000 }, (trends, expected) => {
    const runs = Array.from({ length: 40 }, (_, i) => runSystem(systemMarket(i + 1, { trends })));
    const avg = (f: (r: (typeof runs)[number]) => number) => pct(mean(runs.map(f)));
    expect([avg((r) => r.system.perYear), avg((r) => r.index.perYear), avg((r) => r.system.drawdown), avg((r) => r.index.drawdown), runs.filter((r) => r.system.perYear > r.index.perYear).length]).toEqual(expected);
  });
});
