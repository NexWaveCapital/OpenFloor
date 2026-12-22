/** View model of the drawdown simulator, shared by the first paint and the browser. */
import type { LineSeries } from './linechart';
import { expectancy, recoveryNeeded, simulateMany } from './risk';

export interface SimulatorInput {
  /** Fractions, not percentages. */
  winRate: number;
  payoff: number;
  risk: number;
  trades: number;
  /** Drawdown treated as ruin, as a fraction. */
  ruinAt: number;
  account: number;
  seed: number;
}

export const SIMULATED_ACCOUNTS = 2000;

const dollars = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const pct = (n: number) => {
  const p = n * 100;
  if (p > 0 && p < 0.1) return 'under 0.1%';
  return `${p.toFixed(p > 0 && p < 9.95 ? 1 : 0)}%`;
};

export function runSimulator(i: SimulatorInput) {
  const s = simulateMany(i, { runs: SIMULATED_ACCOUNTS, seed: i.seed, ruinAt: i.ruinAt, points: 60 });
  const edge = expectancy(i.winRate, i.payoff);
  const line = (ys: number[]): [number, number][] => s.bands.trade.map((t, k) => [t, ys[k]! * i.account]);
  const series: LineSeries[] = [
    { label: 'Median account', points: line(s.bands.median) },
    { label: '1 account in 20 was above this', points: line(s.bands.high) },
    { label: '1 account in 20 was below this', points: line(s.bands.low) },
  ];
  const sign = edge < -0.0005 ? '−' : edge > 0.0005 ? '+' : '';
  const out = {
    expectancy: `${sign}${Math.abs(edge).toFixed(2)}R`,
    median: dollars(s.final.median * i.account),
    range: `${dollars(s.final.low * i.account)} to ${dollars(s.final.high * i.account)}`,
    typicalDrawdown: pct(s.drawdown.median),
    badDrawdown: pct(s.drawdown.high),
    recovery: `${pct(recoveryNeeded(s.drawdown.median))} gain to recover`,
    ruined: pct(s.ruined),
    ruinLabel: pct(i.ruinAt),
    losing: pct(s.losing),
    streak: `${Math.round(s.streak.median)} in a row`,
    badStreak: `1 in 20 had ${Math.round(s.streak.high)} or more`,
  };
  const verdict =
    edge <= 0.0005
      ? 'The average trade does not make money before costs, so no choice of risk per trade can make this strategy profitable in the long run.'
      : s.ruined >= 0.2
        ? 'The strategy is profitable on average, but at this risk per trade a large share of accounts reached your ruin level on the way.'
        : 'The strategy is profitable on average. Compare the typical and the bad-case drawdown with what you could sit through.';
  return {
    series,
    out,
    explain: `${SIMULATED_ACCOUNTS.toLocaleString('en-US')} simulated accounts, ${i.trades} trades each, risking ${+(i.risk * 100).toFixed(2)}% of the current balance per trade. ${verdict}`,
    title: `${SIMULATED_ACCOUNTS.toLocaleString('en-US')} simulated accounts over ${i.trades} trades`,
    desc: `Account value from ${dollars(i.account)}. The median account ends at ${out.median}; 90% of accounts end between ${out.range}.`,
  };
}

/** Short dollar labels for the y axis. */
export function axisDollars(n: number): string {
  if (n >= 1e9) return `$${+(n / 1e9).toFixed(1)}B`;
  if (n >= 1e6) return `$${+(n / 1e6).toFixed(1)}M`;
  if (n >= 1000) return `$${+(n / 1000).toFixed(1)}k`;
  return `$${Math.round(n)}`;
}
