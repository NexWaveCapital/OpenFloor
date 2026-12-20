/**
 * Contract math for widely traded CME Group futures. These are public contract facts,
 * written out here, not copied documents. Exchanges change specs occasionally: the
 * `checked` date says when this table was last reviewed. Margin is deliberately absent
 * because it changes often and differs by broker.
 */
export interface FuturesContract {
  symbol: string;
  name: string;
  group: 'Equity index' | 'Energy' | 'Metals' | 'Interest rates' | 'Currencies' | 'Agriculture' | 'Crypto';
  exchange: 'CME' | 'CBOT' | 'NYMEX' | 'COMEX';
  /** Dollars per one full point of price. */
  pointValue: number;
  /** Minimum price increment, in price points. */
  tickSize: number;
  /** How the price is quoted. */
  unit: string;
  micro?: boolean;
}

export const contractsChecked = '2026-12-20';

export const futuresContracts: FuturesContract[] = [
  { symbol: 'ES', name: 'E-mini S&P 500', group: 'Equity index', exchange: 'CME', pointValue: 50, tickSize: 0.25, unit: 'index points' },
  { symbol: 'MES', name: 'Micro E-mini S&P 500', group: 'Equity index', exchange: 'CME', pointValue: 5, tickSize: 0.25, unit: 'index points', micro: true },
  { symbol: 'NQ', name: 'E-mini Nasdaq-100', group: 'Equity index', exchange: 'CME', pointValue: 20, tickSize: 0.25, unit: 'index points' },
  { symbol: 'MNQ', name: 'Micro E-mini Nasdaq-100', group: 'Equity index', exchange: 'CME', pointValue: 2, tickSize: 0.25, unit: 'index points', micro: true },
  { symbol: 'YM', name: 'E-mini Dow ($5)', group: 'Equity index', exchange: 'CBOT', pointValue: 5, tickSize: 1, unit: 'index points' },
  { symbol: 'MYM', name: 'Micro E-mini Dow', group: 'Equity index', exchange: 'CBOT', pointValue: 0.5, tickSize: 1, unit: 'index points', micro: true },
  { symbol: 'RTY', name: 'E-mini Russell 2000', group: 'Equity index', exchange: 'CME', pointValue: 50, tickSize: 0.1, unit: 'index points' },
  { symbol: 'M2K', name: 'Micro E-mini Russell 2000', group: 'Equity index', exchange: 'CME', pointValue: 5, tickSize: 0.1, unit: 'index points', micro: true },
  { symbol: 'CL', name: 'WTI crude oil', group: 'Energy', exchange: 'NYMEX', pointValue: 1000, tickSize: 0.01, unit: 'dollars per barrel' },
  { symbol: 'MCL', name: 'Micro WTI crude oil', group: 'Energy', exchange: 'NYMEX', pointValue: 100, tickSize: 0.01, unit: 'dollars per barrel', micro: true },
  { symbol: 'NG', name: 'Henry Hub natural gas', group: 'Energy', exchange: 'NYMEX', pointValue: 10000, tickSize: 0.001, unit: 'dollars per MMBtu' },
  { symbol: 'GC', name: 'Gold', group: 'Metals', exchange: 'COMEX', pointValue: 100, tickSize: 0.1, unit: 'dollars per troy ounce' },
  { symbol: 'MGC', name: 'Micro gold', group: 'Metals', exchange: 'COMEX', pointValue: 10, tickSize: 0.1, unit: 'dollars per troy ounce', micro: true },
  { symbol: 'SI', name: 'Silver', group: 'Metals', exchange: 'COMEX', pointValue: 5000, tickSize: 0.005, unit: 'dollars per troy ounce' },
  { symbol: 'ZN', name: '10-Year U.S. Treasury Note', group: 'Interest rates', exchange: 'CBOT', pointValue: 1000, tickSize: 1 / 64, unit: 'points of par (quoted in 32nds)' },
  { symbol: 'ZB', name: 'U.S. Treasury Bond', group: 'Interest rates', exchange: 'CBOT', pointValue: 1000, tickSize: 1 / 32, unit: 'points of par (quoted in 32nds)' },
  { symbol: '6E', name: 'Euro FX', group: 'Currencies', exchange: 'CME', pointValue: 125000, tickSize: 0.00005, unit: 'U.S. dollars per euro' },
  { symbol: 'ZC', name: 'Corn', group: 'Agriculture', exchange: 'CBOT', pointValue: 50, tickSize: 0.25, unit: 'cents per bushel' },
  { symbol: 'BTC', name: 'Bitcoin', group: 'Crypto', exchange: 'CME', pointValue: 5, tickSize: 5, unit: 'U.S. dollars per bitcoin' },
  { symbol: 'MBT', name: 'Micro Bitcoin', group: 'Crypto', exchange: 'CME', pointValue: 0.1, tickSize: 5, unit: 'U.S. dollars per bitcoin', micro: true },
];

export const tickValue = (c: FuturesContract) => Math.round(c.pointValue * c.tickSize * 100000) / 100000;
