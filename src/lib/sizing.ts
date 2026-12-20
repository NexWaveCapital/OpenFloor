export interface SizingInput {
  accountSize: number;
  /** Percent of the account to risk, e.g. 1 for 1%. */
  riskPercent: number;
  entry: number;
  stop: number;
  /** Dollars per one-point move per unit: 1 for shares, the contract's point value for futures. */
  pointValue?: number;
}

export interface SizingResult {
  riskBudget: number;
  riskPerUnit: number;
  units: number;
  actualRisk: number;
  notional: number;
  /** Notional value as a multiple of the account. */
  leverage: number;
  direction: 'long' | 'short';
}

/** Units to trade so that a stop-out loses no more than the risk budget. */
export function positionSize(input: SizingInput): SizingResult | null {
  const { accountSize, riskPercent, entry, stop } = input;
  const pointValue = input.pointValue ?? 1;
  const valid = [accountSize, riskPercent, entry, stop, pointValue].every((n) => Number.isFinite(n) && n > 0);
  if (!valid || entry === stop) return null;
  const riskBudget = (accountSize * riskPercent) / 100;
  const riskPerUnit = Math.abs(entry - stop) * pointValue;
  const units = Math.floor(riskBudget / riskPerUnit + 1e-9);
  const notional = units * entry * pointValue;
  return {
    riskBudget,
    riskPerUnit,
    units,
    actualRisk: units * riskPerUnit,
    notional,
    leverage: notional / accountSize,
    direction: stop < entry ? 'long' : 'short',
  };
}
