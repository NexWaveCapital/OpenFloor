/**
 * Time decay of a single option with the underlying price, volatility and rate held constant.
 * Shared by the time decay explorer's first paint and its in-browser updates.
 */
import { blackScholes, type OptionType } from './pricing';
import type { LineSeries } from './linechart';

export interface DecayInput {
  type: OptionType;
  spot: number;
  strike: number;
  /** Calendar days to expiration today. */
  days: number;
  vol: number;
  rate: number;
}

export interface DecayRow {
  days: number;
  price: number;
  extrinsic: number;
  /** Dollars per share per calendar day (negative for a long option). */
  theta: number;
  /** Share of today's model value lost by this point, in percent. */
  lostPct: number;
}

const value = (i: DecayInput, days: number) =>
  blackScholes({ type: i.type, spot: i.spot, strike: i.strike, years: days / 365, vol: i.vol, rate: i.rate });

/** Values at a handful of milestones: today, three quarters, half and a quarter of the time left, the last week, and expiration. */
export function decayRows(i: DecayInput): DecayRow[] {
  const marks = [i.days, Math.round((i.days * 3) / 4), Math.round(i.days / 2), Math.round(i.days / 4), 7, 3, 1, 0];
  const days = [...new Set(marks.filter((d) => d >= 0 && d <= i.days))].sort((a, b) => b - a);
  const today = value(i, i.days).price;
  return days.map((d) => {
    const r = value(i, d);
    return {
      days: d,
      price: r.price,
      extrinsic: Math.max(0, r.price - r.intrinsic),
      theta: d === 0 ? 0 : r.theta,
      lostPct: today > 0 ? ((today - r.price) / today) * 100 : 0,
    };
  });
}

export function decaySeries(i: DecayInput): { series: LineSeries[]; title: string; desc: string; explain: string } {
  const step = Math.max(1, Math.round(i.days / 180));
  const price: [number, number][] = [];
  const extrinsic: [number, number][] = [];
  for (let d = i.days; d >= 0; d -= step) {
    const r = value(i, d);
    price.push([d, r.price]);
    extrinsic.push([d, Math.max(0, r.price - r.intrinsic)]);
  }
  if (price[price.length - 1][0] !== 0) {
    const r = value(i, 0);
    price.push([0, r.price]);
    extrinsic.push([0, 0]);
  }
  const today = value(i, i.days);
  const hasIntrinsic = today.intrinsic > 1e-9;
  const name = `$${i.strike} ${i.type}`;
  const series: LineSeries[] = hasIntrinsic
    ? [
        { label: 'Option value', points: price },
        { label: 'Time value only', points: extrinsic },
      ]
    : [{ label: 'Option value (all time value)', points: price }];

  const half = value(i, Math.round(i.days / 2)).price;
  const week = i.days > 7 ? value(i, 7).price : today.price;
  const expiry = value(i, 0).price;
  const lastWeekPct = today.price > 0 ? ((week - expiry) / today.price) * 100 : 0;
  const firstHalfPct = today.price > 0 ? ((today.price - half) / today.price) * 100 : 0;
  const ext = Math.max(0, today.price - today.intrinsic);
  const moneyness = hasIntrinsic ? 'in the money' : i.spot === i.strike ? 'at the money' : 'out of the money';

  const desc =
    `Model value of a ${name} with the underlying held at $${i.spot}: ` +
    `$${today.price.toFixed(2)} with ${i.days} days left, $${half.toFixed(2)} at ${Math.round(i.days / 2)} days` +
    (i.days > 7 ? `, $${week.toFixed(2)} at 7 days` : '') +
    `, and $${expiry.toFixed(2)} at expiration.`;

  const explain =
    `This ${name} is ${moneyness}. Of its $${today.price.toFixed(2)} model value, $${ext.toFixed(2)} is time value that ` +
    `will be gone by expiration if the price stays at $${i.spot}. It loses ${firstHalfPct.toFixed(0)}% of its value in the ` +
    `first half of the period` +
    (i.days > 14 ? `, and ${lastWeekPct.toFixed(0)}% of today's value disappears in the final week.` : '.');

  return { series, title: `Value of the ${name} as expiration approaches`, desc, explain };
}
