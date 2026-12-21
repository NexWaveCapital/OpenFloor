/**
 * Option pricing for teaching: the Black-Scholes-Merton model for European options on a
 * stock or index with a continuous dividend yield, its Greeks, implied volatility, and the
 * expected-move and probability figures traders quote. Pure functions, shared by lessons,
 * diagrams and the in-browser calculators.
 *
 * Conventions:
 * - Time is in years. Calendar days are converted with daysToYears (365-day year).
 * - Rates, yields and volatility are decimals: 0.05 for 5%.
 * - Theta is per calendar day, vega per 1 volatility point, rho per 1 percentage point.
 */

export type OptionType = 'call' | 'put';

export interface PricingInput {
  type: OptionType;
  /** Price of the underlying. */
  spot: number;
  strike: number;
  /** Time to expiration in years. */
  years: number;
  /** Annualized volatility as a decimal, e.g. 0.2. */
  vol: number;
  /** Risk-free interest rate as a decimal. */
  rate?: number;
  /** Continuous dividend yield as a decimal. */
  dividendYield?: number;
}

export interface PricingResult {
  price: number;
  intrinsic: number;
  extrinsic: number;
  delta: number;
  gamma: number;
  /** Change in price per calendar day, all else equal. */
  theta: number;
  /** Change in price for a 1-point (0.01) rise in volatility. */
  vega: number;
  /** Change in price for a 1-percentage-point (0.01) rise in the interest rate. */
  rho: number;
  /** Risk-neutral probability that the option expires in the money, N(d2) for a call. */
  probabilityItm: number;
}

export const daysToYears = (days: number) => days / 365;

/** Standard normal density. */
export function normPdf(x: number): number {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

/**
 * Standard normal cumulative distribution, Hart's algorithm as given by Graeme West (2005),
 * accurate to about double precision.
 */
export function normCdf(x: number): number {
  const a = Math.abs(x);
  let c: number;
  if (a > 37) {
    c = 0;
  } else {
    const e = Math.exp(-(a * a) / 2);
    if (a < 7.07106781186547) {
      let n = 3.52624965998911e-2 * a + 0.700383064443688;
      n = n * a + 6.37396220353165;
      n = n * a + 33.912866078383;
      n = n * a + 112.079291497871;
      n = n * a + 221.213596169931;
      n = n * a + 220.206867912376;
      let d = 8.83883476483184e-2 * a + 1.75566716318264;
      d = d * a + 16.064177579207;
      d = d * a + 86.7807322029461;
      d = d * a + 296.564248779674;
      d = d * a + 637.333633378831;
      d = d * a + 793.826512519948;
      d = d * a + 440.413735824752;
      c = (e * n) / d;
    } else {
      let b = a + 0.65;
      b = a + 4 / b;
      b = a + 3 / b;
      b = a + 2 / b;
      b = a + 1 / b;
      c = e / b / 2.506628274631;
    }
  }
  return x > 0 ? 1 - c : c;
}

function intrinsicValue(type: OptionType, spot: number, strike: number) {
  return type === 'call' ? Math.max(spot - strike, 0) : Math.max(strike - spot, 0);
}

/** Black-Scholes-Merton price and Greeks for a European option. */
export function blackScholes(input: PricingInput): PricingResult {
  const { type, spot: S, strike: K, years: T, vol: v } = input;
  const r = input.rate ?? 0;
  const q = input.dividendYield ?? 0;
  const intrinsic = intrinsicValue(type, S, K);

  if (!(S > 0) || !(K > 0) || !(v >= 0) || !(T >= 0)) {
    throw new RangeError('Spot and strike must be positive; volatility and time cannot be negative.');
  }

  // At expiration, or with no volatility, the option is worth its discounted forward intrinsic value.
  if (T === 0 || v === 0) {
    const fwd = S * Math.exp((r - q) * T);
    const itm = type === 'call' ? fwd > K : fwd < K;
    const disc = Math.exp(-r * T);
    const price = disc * intrinsicValue(type, fwd, K);
    const sign = type === 'call' ? 1 : -1;
    return {
      price,
      intrinsic,
      extrinsic: price - intrinsic,
      delta: itm ? sign * Math.exp(-q * T) : 0,
      gamma: 0,
      theta: 0,
      vega: 0,
      rho: 0,
      probabilityItm: itm ? 1 : 0,
    };
  }

  const sqrtT = Math.sqrt(T);
  const d1 = (Math.log(S / K) + (r - q + (v * v) / 2) * T) / (v * sqrtT);
  const d2 = d1 - v * sqrtT;
  const dq = Math.exp(-q * T);
  const dr = Math.exp(-r * T);
  const pdf = normPdf(d1);

  const gamma = (dq * pdf) / (S * v * sqrtT);
  const vegaPerUnit = S * dq * pdf * sqrtT;
  const decay = (-S * dq * pdf * v) / (2 * sqrtT);

  let price: number, delta: number, thetaYear: number, rhoPerUnit: number, probabilityItm: number;
  if (type === 'call') {
    price = S * dq * normCdf(d1) - K * dr * normCdf(d2);
    delta = dq * normCdf(d1);
    thetaYear = decay - r * K * dr * normCdf(d2) + q * S * dq * normCdf(d1);
    rhoPerUnit = K * T * dr * normCdf(d2);
    probabilityItm = normCdf(d2);
  } else {
    price = K * dr * normCdf(-d2) - S * dq * normCdf(-d1);
    delta = -dq * normCdf(-d1);
    thetaYear = decay + r * K * dr * normCdf(-d2) - q * S * dq * normCdf(-d1);
    rhoPerUnit = -K * T * dr * normCdf(-d2);
    probabilityItm = normCdf(-d2);
  }

  return {
    price,
    intrinsic,
    extrinsic: price - intrinsic,
    delta,
    gamma,
    theta: thetaYear / 365,
    vega: vegaPerUnit / 100,
    rho: rhoPerUnit / 100,
    probabilityItm,
  };
}

/**
 * The volatility that makes the model price equal a market price, found by bisection.
 * Returns null when no volatility between 0.1% and 500% fits (for example, a price below
 * intrinsic value).
 */
export function impliedVolatility(price: number, input: Omit<PricingInput, 'vol'>): number | null {
  const at = (vol: number) => blackScholes({ ...input, vol }).price;
  let lo = 0.001;
  let hi = 5;
  if (!(price > at(lo) - 1e-9) || !(price < at(hi) + 1e-9)) return null;
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2;
    if (at(mid) > price) hi = mid;
    else lo = mid;
    if (hi - lo < 1e-7) break;
  }
  return (lo + hi) / 2;
}

/**
 * The one-standard-deviation move implied by a volatility over a number of calendar days:
 * spot × vol × √(days / 365). Roughly two times in three, under the model's assumptions,
 * the price ends within this distance of where it started.
 */
export function expectedMove(spot: number, vol: number, days: number): number {
  return spot * vol * Math.sqrt(daysToYears(days));
}

/** Risk-neutral probability that the underlying finishes above a price at expiration. */
export function probabilityAbove(
  spot: number,
  level: number,
  years: number,
  vol: number,
  rate = 0,
  dividendYield = 0,
): number {
  if (years <= 0 || vol <= 0) return spot * Math.exp((rate - dividendYield) * years) > level ? 1 : 0;
  const d2 = (Math.log(spot / level) + (rate - dividendYield - (vol * vol) / 2) * years) / (vol * Math.sqrt(years));
  return normCdf(d2);
}

/* ---------- Position Greeks ---------- */

export interface PositionGreeksInput {
  spot: number;
  /** Calendar days to expiration for every option leg. */
  days: number;
  vol: number;
  rate?: number;
  dividendYield?: number;
  /** Shares per option contract. */
  multiplier?: number;
}

export interface PositionGreeks {
  /** Share-equivalent delta: the dollar change for a $1 rise in the underlying. */
  delta: number;
  /** Change in share-equivalent delta for a $1 rise. */
  gamma: number;
  /** Dollars per calendar day. */
  theta: number;
  /** Dollars per 1 point of volatility. */
  vega: number;
  /** Current model value of the option legs (positive = worth that much to you). */
  value: number;
}

/**
 * Net Greeks of a position of option and stock legs, using Black-Scholes with one volatility
 * for every leg. A teaching approximation: real strikes trade at different implied volatilities.
 */
export function positionGreeks(
  legs: { kind: 'call' | 'put' | 'stock'; side: 'long' | 'short'; strike: number; quantity: number; days?: number }[],
  input: PositionGreeksInput,
): PositionGreeks {
  const m = input.multiplier ?? 100;
  const total: PositionGreeks = { delta: 0, gamma: 0, theta: 0, vega: 0, value: 0 };
  for (const leg of legs) {
    const s = leg.side === 'long' ? 1 : -1;
    if (leg.kind === 'stock') {
      total.delta += s * leg.quantity;
      continue;
    }
    const g = blackScholes({
      type: leg.kind,
      spot: input.spot,
      strike: leg.strike,
      years: daysToYears(leg.days ?? input.days),
      vol: input.vol,
      rate: input.rate,
      dividendYield: input.dividendYield,
    });
    const k = s * leg.quantity * m;
    total.delta += k * g.delta;
    total.gamma += k * g.gamma;
    total.theta += k * g.theta;
    total.vega += k * g.vega;
    total.value += k * g.price;
  }
  return total;
}

/* ---------- Profit and loss before expiration ---------- */

export interface HorizonInput {
  /** Days from today at which to value the position (0 = today). */
  elapsed: number;
  /** Days to expiration for legs that do not set their own `days`. */
  days: number;
  vol: number;
  rate?: number;
  dividendYield?: number;
  multiplier?: number;
}

/**
 * Model profit or loss of a position if the underlying is at `spot` after `elapsed` days,
 * with volatility and rates unchanged. Legs that have expired by then are worth their intrinsic
 * value; the rest are valued with Black-Scholes. Premiums are the entry prices per share.
 */
export function horizonPnl(
  legs: { kind: 'call' | 'put' | 'stock'; side: 'long' | 'short'; strike: number; premium: number; quantity: number; days?: number }[],
  spot: number,
  input: HorizonInput,
): number {
  const m = input.multiplier ?? 100;
  let total = 0;
  for (const leg of legs) {
    const s = leg.side === 'long' ? 1 : -1;
    if (leg.kind === 'stock') {
      total += s * (spot - leg.strike) * leg.quantity;
      continue;
    }
    const left = (leg.days ?? input.days) - input.elapsed;
    const value =
      left <= 0
        ? leg.kind === 'call'
          ? Math.max(spot - leg.strike, 0)
          : Math.max(leg.strike - spot, 0)
        : blackScholes({
            type: leg.kind,
            spot,
            strike: leg.strike,
            years: daysToYears(left),
            vol: input.vol,
            rate: input.rate,
            dividendYield: input.dividendYield,
          }).price;
    total += s * (value - leg.premium) * leg.quantity * m;
  }
  return total;
}

/* ---------- Expected move ---------- */

export interface MoveInput {
  spot: number;
  /** Annualized implied volatility as a decimal (0.25 = 25%). */
  vol: number;
  /** Days in the period, counted in the units of `basis`. */
  days: number;
  /** 365 to count calendar days, 252 to count trading days. */
  basis?: 365 | 252;
  rate?: number;
}

export interface MoveStats {
  years: number;
  /** One standard deviation in price terms: spot × vol × √years. */
  move: number;
  /** The move as a fraction of the spot price. */
  movePct: number;
  oneSd: [number, number];
  twoSd: [number, number];
  /** Model (risk-neutral, log-normal) probabilities. */
  pInsideOne: number;
  pAboveOne: number;
  pBelowOne: number;
  pInsideTwo: number;
}

/** The one- and two-standard-deviation ranges implied by a volatility, with model probabilities. */
export function moveStats(input: MoveInput): MoveStats {
  const years = input.days / (input.basis ?? 365);
  const move = input.spot * input.vol * Math.sqrt(years);
  const rate = input.rate ?? 0;
  const above = (level: number) => (level <= 0 ? 1 : probabilityAbove(input.spot, level, years, input.vol, rate));
  const oneSd: [number, number] = [input.spot - move, input.spot + move];
  const twoSd: [number, number] = [input.spot - 2 * move, input.spot + 2 * move];
  const pAboveOne = above(oneSd[1]);
  const pBelowOne = 1 - above(oneSd[0]);
  return {
    years,
    move,
    movePct: input.spot > 0 ? move / input.spot : 0,
    oneSd,
    twoSd,
    pInsideOne: 1 - pAboveOne - pBelowOne,
    pAboveOne,
    pBelowOne,
    pInsideTwo: above(twoSd[0]) - above(twoSd[1]),
  };
}

/**
 * Rough implied volatility from an at-the-money straddle price. The straddle prices the average
 * absolute move, about √(2/π) ≈ 0.798 of one standard deviation, so σ ≈ straddle ÷ (0.798 × S × √t).
 * Ignores interest rates and assumes the strike is at the current price.
 */
export function volFromStraddle(straddle: number, spot: number, years: number): number {
  if (!(straddle > 0 && spot > 0 && years > 0)) return NaN;
  return straddle / (Math.sqrt(2 / Math.PI) * spot * Math.sqrt(years));
}
