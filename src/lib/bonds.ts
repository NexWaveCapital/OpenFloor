/**
 * Bond arithmetic for the Treasury futures lesson. Prices are per $100 of face value, coupons are
 * paid twice a year and yields use semi-annual compounding, as U.S. Treasury notes and bonds do.
 */

/** Price per $100 of face value of a bond with whole half-year periods left. Rates such as 0.04. */
export function bondPrice(coupon: number, yieldRate: number, years: number): number {
  const n = Math.round(years * 2);
  if (n < 1) throw new Error('A bond needs at least one half-year left');
  const c = (coupon * 100) / 2;
  const y = yieldRate / 2;
  let price = 0;
  for (let k = 1; k <= n; k++) price += c / (1 + y) ** k;
  return price + 100 / (1 + y) ** n;
}

/** Dollars gained or lost on `face` dollars of a bond when its yield moves by one basis point. */
export function dv01(coupon: number, yieldRate: number, years: number, face: number): number {
  const bp = 0.0001;
  const move = bondPrice(coupon, yieldRate - bp / 2, years) - bondPrice(coupon, yieldRate + bp / 2, years);
  return (move / 100) * face;
}

/**
 * A Treasury futures quote as traders write it: whole points, a hyphen, 32nds, then a last digit for
 * the part of a 32nd (2 = a quarter, 5 = a half, 7 = three quarters). 110.515625 is "110-165".
 */
export function thirtySeconds(price: number): string {
  const quarters = Math.round(price * 128);
  const points = Math.floor(quarters / 128);
  const rest = quarters - points * 128;
  const whole = Math.floor(rest / 4);
  const part = ['', '2', '5', '7'][rest % 4];
  return `${points}-${String(whole).padStart(2, '0')}${part}`;
}

/** Decimal price from a quote such as "110-165". The optional third digit is 0, 2, 5 or 7. */
export function fromThirtySeconds(quote: string): number {
  const m = /^(\d+)-(\d{2})([0257])?$/.exec(quote);
  if (!m || Number(m[2]) > 31) throw new Error(`Bad Treasury futures quote "${quote}"`);
  const part = { '0': 0, '2': 0.25, '5': 0.5, '7': 0.75 }[m[3] ?? '0']!;
  return Number(m[1]) + (Number(m[2]) + part) / 32;
}
