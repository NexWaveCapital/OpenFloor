/**
 * Futures pricing arithmetic used in the lessons: the cost-of-carry fair value of a stock index
 * future, basis, and the shape of a curve of contract months. Inputs in lessons are hypothetical.
 */

/**
 * Cost-of-carry fair value of an index future with simple interest:
 * F = S × (1 + (r − q) × days / dayCount), where r is the interest rate and q the index's
 * dividend yield, both annual decimals.
 */
export function fairValue(spot: number, rate: number, dividendYield: number, days: number, dayCount = 365): number {
  if (!(spot > 0)) throw new Error('Spot must be positive');
  if (days < 0) throw new Error('Days to expiration cannot be negative');
  return spot * (1 + ((rate - dividendYield) * days) / dayCount);
}

/** Basis as futures minus spot, the convention most index traders quote. */
export function basis(futures: number, spot: number): number {
  return futures - spot;
}

export type CurveShape = 'contango' | 'backwardation' | 'mixed' | 'flat';

/** Contango if every later month is higher, backwardation if every later month is lower. */
export function curveShape(prices: number[]): CurveShape {
  if (prices.length < 2) throw new Error('A curve needs at least two months');
  const steps = prices.slice(1).map((p, i) => p - prices[i]!);
  if (steps.every((d) => d > 0)) return 'contango';
  if (steps.every((d) => d < 0)) return 'backwardation';
  if (steps.every((d) => d === 0)) return 'flat';
  return 'mixed';
}

/**
 * The approximate return from rolling a long position each month if the curve keeps its shape and
 * each contract converges to the price of the one before it: (near − next) ÷ next per roll.
 */
export function rollReturn(near: number, next: number): number {
  return (near - next) / next;
}
