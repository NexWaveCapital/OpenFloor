/**
 * Bootstrap resampling of trade results: draw the same number of trades from a list, with
 * replacement, many times, to see how much a result depends on which trades happened to occur.
 * Seeded, so a lesson's figures never change between builds.
 */
import { rng } from './marketdata';
import { mean, quantile, stdev } from './risk';

export interface Range {
  low: number;
  median: number;
  high: number;
}

export interface BootstrapResult {
  /** Average result per trade across the resamples: 5th percentile, median and 95th. */
  average: Range;
  /** Largest fall in cumulative R across the resamples. */
  drawdown: Range;
  /** Share of resamples whose average was zero or worse. */
  lossShare: number;
}

export function bootstrap(results: number[], { runs = 10_000, seed = 1, tail = 0.05 } = {}): BootstrapResult {
  if (results.length < 2) throw new Error('Resampling needs at least two trades');
  const rand = rng(seed);
  const averages: number[] = [];
  const drawdowns: number[] = [];
  for (let r = 0; r < runs; r++) {
    let sum = 0;
    let peak = 0;
    let worst = 0;
    for (let i = 0; i < results.length; i++) {
      sum += results[Math.floor(rand() * results.length)]!;
      peak = Math.max(peak, sum);
      worst = Math.max(worst, peak - sum);
    }
    averages.push(sum / results.length);
    drawdowns.push(worst);
  }
  averages.sort((a, b) => a - b);
  drawdowns.sort((a, b) => a - b);
  const range = (xs: number[]): Range => ({ low: quantile(xs, tail), median: quantile(xs, 0.5), high: quantile(xs, 1 - tail) });
  return { average: range(averages), drawdown: range(drawdowns), lossShare: averages.filter((a) => a <= 0).length / runs };
}

/** t-statistic of a list of results: how many standard errors the average is from zero. */
export function tStat(results: number[]): number {
  return mean(results) / (stdev(results) / Math.sqrt(results.length));
}
