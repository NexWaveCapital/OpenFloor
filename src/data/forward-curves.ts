/**
 * Hypothetical futures curves for the contango and backwardation lesson. Prices are invented and
 * shaped for teaching; they are not quotes from any real market or date.
 */
export interface Curve {
  label: string;
  unit: string;
  months: string[];
  prices: number[];
}

export const CURVES: Record<string, Curve> = {
  /** A well-supplied commodity: each later month costs more, roughly the cost of storing and financing. */
  'oil-contango': {
    label: 'Crude oil, well supplied',
    unit: '$ per barrel',
    months: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    prices: [70.0, 70.55, 71.05, 71.5, 71.9, 72.25],
  },
  /** The same commodity when supply is tight now: buyers pay up for the nearest barrels. */
  'oil-backwardation': {
    label: 'Crude oil, tight supply',
    unit: '$ per barrel',
    months: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    prices: [78.0, 77.2, 76.5, 75.9, 75.4, 75.0],
  },
  /** Natural gas: winter months carry a premium because heating demand draws down storage. */
  'gas-seasonal': {
    label: 'Natural gas',
    unit: '$ per MMBtu',
    months: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    prices: [3.0, 3.02, 3.12, 3.24, 3.27, 3.24, 3.31, 3.62, 4.05, 4.3, 4.12, 3.58],
  },
  /** Corn with a tight old crop: the price drops at the first month of the new harvest. */
  'corn-old-new': {
    label: 'Corn',
    unit: 'cents per bushel',
    months: ['Mar', 'May', 'Jul', 'Sep', 'Dec', 'Mar next'],
    prices: [462, 468, 471, 446, 440, 453],
  },
};
