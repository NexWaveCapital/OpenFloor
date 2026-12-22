/**
 * Portfolio arithmetic for the advanced stock lessons: volatility and risk shares of a set of
 * weights, how correlation follows from a common market factor, hedge sizes, and the share count
 * allowed by several limits at once. Rates, weights and volatilities are decimals.
 */

/** Volatility of a portfolio from its weights, the volatility of each holding and their correlations. */
export function portfolioVol(weights: number[], vols: number[], corr: number[][]): number {
  let v = 0;
  for (let i = 0; i < weights.length; i++) {
    for (let j = 0; j < weights.length; j++) v += weights[i]! * weights[j]! * vols[i]! * vols[j]! * corr[i]![j]!;
  }
  return Math.sqrt(v);
}

/** Share of the portfolio's variance that comes from each holding. The shares add up to 1. */
export function riskShares(weights: number[], vols: number[], corr: number[][]): number[] {
  const total = portfolioVol(weights, vols, corr) ** 2;
  return weights.map((w, i) => (w * vols[i]! * weights.reduce((s, x, j) => s + x * vols[j]! * corr[i]![j]!, 0)) / total);
}

/** Weights in proportion to 1 ÷ volatility, so that each holding swings by the same amount. */
export function inverseVolWeights(vols: number[]): number[] {
  const total = vols.reduce((s, v) => s + 1 / v, 0);
  return vols.map((v) => 1 / v / total);
}

/** Volatility of n equal holdings with the same volatility and the same correlation between each pair. */
export function equalPortfolioVol(n: number, vol: number, correlation: number): number {
  return vol * Math.sqrt(1 / n + (1 - 1 / n) * correlation);
}

/**
 * Correlation between two stocks that share only the market: beta² × market variance as a share of
 * total variance. It rises whenever the market becomes more volatile, even if the companies do not change.
 */
export function factorCorrelation(marketVol: number, ownVol: number, beta = 1): number {
  const market = (beta * marketVol) ** 2;
  return market / (market + ownVol ** 2);
}

/** Slope of one return series on another: covariance ÷ variance of the market. */
export function betaOf(stock: number[], market: number[]): number {
  const mean = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;
  const ms = mean(stock);
  const mm = mean(market);
  let cov = 0;
  let varM = 0;
  stock.forEach((s, i) => {
    cov += (s - ms) * (market[i]! - mm);
    varM += (market[i]! - mm) ** 2;
  });
  return cov / varM;
}

/** Dollars of index to sell short to bring a portfolio's beta down to `target`. */
export function hedgeNotional(value: number, beta: number, target = 0): number {
  return value * (beta - target);
}

/** Volatility left after a full market hedge, given the portfolio's correlation with the index. */
export function hedgedVol(vol: number, correlation: number): number {
  return vol * Math.sqrt(1 - correlation ** 2);
}

export interface StockSizeInput {
  account: number;
  /** Share of the account risked between entry and stop. */
  riskPct: number;
  price: number;
  stop: number;
  /** Largest share of the account in one stock. */
  maxWeight: number;
  /** Average daily volume in shares, and the largest share of it to hold. */
  averageVolume: number;
  maxVolumeShare: number;
  /** A bad overnight gap to survive, and the most the account may lose in it. */
  gap: number;
  maxGapLoss: number;
}

/** Shares allowed by each limit, and the smallest of them. */
export function stockSize(s: StockSizeInput) {
  const limits = {
    risk: Math.floor((s.account * s.riskPct) / (s.price - s.stop) + 1e-9),
    weight: Math.floor((s.account * s.maxWeight) / s.price + 1e-9),
    liquidity: Math.floor(s.averageVolume * s.maxVolumeShare + 1e-9),
    gap: Math.floor((s.account * s.maxGapLoss) / (s.price * s.gap) + 1e-9),
  };
  const shares = Math.min(...Object.values(limits));
  const binding = (Object.keys(limits) as (keyof typeof limits)[]).find((k) => limits[k] === shares)!;
  return { limits, shares, binding };
}
