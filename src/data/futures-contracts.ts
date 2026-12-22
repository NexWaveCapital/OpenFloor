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
  /** What one contract covers, such as "$50 × index" or "1,000 barrels". */
  size: string;
  /** How an open position ends if it is held to expiration. */
  settles: 'cash' | 'delivery';
  /** The tick written as a fraction, for contracts quoted in 32nds. */
  tickText?: string;
  micro?: boolean;
  /** Smaller than a micro: the E-nano index contracts and one-ounce gold. */
  nano?: boolean;
}

export const contractsChecked = '2026-12-22';

export const futuresContracts: FuturesContract[] = [
  { symbol: 'ES', name: 'E-mini S&P 500', group: 'Equity index', exchange: 'CME', pointValue: 50, tickSize: 0.25, unit: 'index points', size: '$50 × index', settles: 'cash' },
  { symbol: 'MES', name: 'Micro E-mini S&P 500', group: 'Equity index', exchange: 'CME', pointValue: 5, tickSize: 0.25, unit: 'index points', size: '$5 × index', settles: 'cash', micro: true },
  { symbol: 'NES', name: 'E-nano S&P 500', group: 'Equity index', exchange: 'CME', pointValue: 0.5, tickSize: 0.5, unit: 'index points', size: '$0.50 × index', settles: 'cash', nano: true },
  { symbol: 'NQ', name: 'E-mini Nasdaq-100', group: 'Equity index', exchange: 'CME', pointValue: 20, tickSize: 0.25, unit: 'index points', size: '$20 × index', settles: 'cash' },
  { symbol: 'MNQ', name: 'Micro E-mini Nasdaq-100', group: 'Equity index', exchange: 'CME', pointValue: 2, tickSize: 0.25, unit: 'index points', size: '$2 × index', settles: 'cash', micro: true },
  { symbol: 'NNQ', name: 'E-nano Nasdaq-100', group: 'Equity index', exchange: 'CME', pointValue: 0.2, tickSize: 0.5, unit: 'index points', size: '$0.20 × index', settles: 'cash', nano: true },
  { symbol: 'YM', name: 'E-mini Dow ($5)', group: 'Equity index', exchange: 'CBOT', pointValue: 5, tickSize: 1, unit: 'index points', size: '$5 × index', settles: 'cash' },
  { symbol: 'MYM', name: 'Micro E-mini Dow', group: 'Equity index', exchange: 'CBOT', pointValue: 0.5, tickSize: 1, unit: 'index points', size: '$0.50 × index', settles: 'cash', micro: true },
  { symbol: 'NDOW', name: 'E-nano Dow', group: 'Equity index', exchange: 'CBOT', pointValue: 0.05, tickSize: 2, unit: 'index points', size: '$0.05 × index', settles: 'cash', nano: true },
  { symbol: 'RTY', name: 'E-mini Russell 2000', group: 'Equity index', exchange: 'CME', pointValue: 50, tickSize: 0.1, unit: 'index points', size: '$50 × index', settles: 'cash' },
  { symbol: 'M2K', name: 'Micro E-mini Russell 2000', group: 'Equity index', exchange: 'CME', pointValue: 5, tickSize: 0.1, unit: 'index points', size: '$5 × index', settles: 'cash', micro: true },
  { symbol: 'N2K', name: 'E-nano Russell 2000', group: 'Equity index', exchange: 'CME', pointValue: 0.5, tickSize: 0.2, unit: 'index points', size: '$0.50 × index', settles: 'cash', nano: true },
  { symbol: 'CL', name: 'WTI crude oil', group: 'Energy', exchange: 'NYMEX', pointValue: 1000, tickSize: 0.01, unit: 'dollars per barrel', size: '1,000 barrels', settles: 'delivery' },
  { symbol: 'MCL', name: 'Micro WTI crude oil', group: 'Energy', exchange: 'NYMEX', pointValue: 100, tickSize: 0.01, unit: 'dollars per barrel', size: '100 barrels', settles: 'cash', micro: true },
  { symbol: 'NG', name: 'Henry Hub natural gas', group: 'Energy', exchange: 'NYMEX', pointValue: 10000, tickSize: 0.001, unit: 'dollars per MMBtu', size: '10,000 MMBtu', settles: 'delivery' },
  { symbol: 'RB', name: 'RBOB gasoline', group: 'Energy', exchange: 'NYMEX', pointValue: 42000, tickSize: 0.0001, unit: 'dollars per gallon', size: '42,000 gallons', settles: 'delivery' },
  { symbol: 'HO', name: 'NY Harbor ULSD (heating oil)', group: 'Energy', exchange: 'NYMEX', pointValue: 42000, tickSize: 0.0001, unit: 'dollars per gallon', size: '42,000 gallons', settles: 'delivery' },
  { symbol: 'GC', name: 'Gold', group: 'Metals', exchange: 'COMEX', pointValue: 100, tickSize: 0.1, unit: 'dollars per troy ounce', size: '100 troy ounces', settles: 'delivery' },
  { symbol: 'MGC', name: 'Micro gold', group: 'Metals', exchange: 'COMEX', pointValue: 10, tickSize: 0.1, unit: 'dollars per troy ounce', size: '10 troy ounces', settles: 'delivery', micro: true },
  { symbol: '1OZ', name: '1-Ounce Gold', group: 'Metals', exchange: 'COMEX', pointValue: 1, tickSize: 0.25, unit: 'dollars per troy ounce', size: '1 troy ounce', settles: 'cash', nano: true },
  { symbol: 'SI', name: 'Silver', group: 'Metals', exchange: 'COMEX', pointValue: 5000, tickSize: 0.005, unit: 'dollars per troy ounce', size: '5,000 troy ounces', settles: 'delivery' },
  { symbol: 'SIL', name: 'Micro silver', group: 'Metals', exchange: 'COMEX', pointValue: 1000, tickSize: 0.005, unit: 'dollars per troy ounce', size: '1,000 troy ounces', settles: 'delivery', micro: true },
  { symbol: 'SIC', name: '100-Ounce Silver', group: 'Metals', exchange: 'COMEX', pointValue: 100, tickSize: 0.01, unit: 'dollars per troy ounce', size: '100 troy ounces', settles: 'cash', nano: true },
  { symbol: 'HG', name: 'Copper', group: 'Metals', exchange: 'COMEX', pointValue: 25000, tickSize: 0.0005, unit: 'dollars per pound', size: '25,000 pounds', settles: 'delivery' },
  { symbol: 'MHG', name: 'Micro copper', group: 'Metals', exchange: 'COMEX', pointValue: 2500, tickSize: 0.0005, unit: 'dollars per pound', size: '2,500 pounds', settles: 'cash', micro: true },
  { symbol: 'ZT', name: '2-Year U.S. Treasury Note', group: 'Interest rates', exchange: 'CBOT', pointValue: 2000, tickSize: 1 / 256, unit: 'points of par (quoted in 32nds)', size: '$200,000 face value', settles: 'delivery', tickText: '1/8 of 1/32' },
  { symbol: 'ZF', name: '5-Year U.S. Treasury Note', group: 'Interest rates', exchange: 'CBOT', pointValue: 1000, tickSize: 1 / 128, unit: 'points of par (quoted in 32nds)', size: '$100,000 face value', settles: 'delivery', tickText: '1/4 of 1/32' },
  { symbol: 'ZN', name: '10-Year U.S. Treasury Note', group: 'Interest rates', exchange: 'CBOT', pointValue: 1000, tickSize: 1 / 64, unit: 'points of par (quoted in 32nds)', size: '$100,000 face value', settles: 'delivery', tickText: '1/2 of 1/32' },
  { symbol: 'TN', name: 'Ultra 10-Year U.S. Treasury Note', group: 'Interest rates', exchange: 'CBOT', pointValue: 1000, tickSize: 1 / 64, unit: 'points of par (quoted in 32nds)', size: '$100,000 face value', settles: 'delivery', tickText: '1/2 of 1/32' },
  { symbol: 'ZB', name: 'U.S. Treasury Bond', group: 'Interest rates', exchange: 'CBOT', pointValue: 1000, tickSize: 1 / 32, unit: 'points of par (quoted in 32nds)', size: '$100,000 face value', settles: 'delivery', tickText: '1/32' },
  { symbol: 'UB', name: 'Ultra U.S. Treasury Bond', group: 'Interest rates', exchange: 'CBOT', pointValue: 1000, tickSize: 1 / 32, unit: 'points of par (quoted in 32nds)', size: '$100,000 face value', settles: 'delivery', tickText: '1/32' },
  { symbol: '6E', name: 'Euro FX', group: 'Currencies', exchange: 'CME', pointValue: 125000, tickSize: 5e-05, unit: 'U.S. dollars per euro', size: '125,000 euros', settles: 'delivery' },
  { symbol: 'M6E', name: 'Micro euro', group: 'Currencies', exchange: 'CME', pointValue: 12500, tickSize: 0.0001, unit: 'U.S. dollars per euro', size: '12,500 euros', settles: 'delivery', micro: true },
  { symbol: '6J', name: 'Japanese yen', group: 'Currencies', exchange: 'CME', pointValue: 12500000, tickSize: 0.0000005, unit: 'U.S. dollars per yen', size: '12,500,000 yen', settles: 'delivery' },
  { symbol: '6B', name: 'British pound', group: 'Currencies', exchange: 'CME', pointValue: 62500, tickSize: 0.0001, unit: 'U.S. dollars per pound', size: '62,500 pounds', settles: 'delivery' },
  { symbol: '6A', name: 'Australian dollar', group: 'Currencies', exchange: 'CME', pointValue: 100000, tickSize: 5e-05, unit: 'U.S. dollars per Australian dollar', size: '100,000 Australian dollars', settles: 'delivery' },
  { symbol: '6C', name: 'Canadian dollar', group: 'Currencies', exchange: 'CME', pointValue: 100000, tickSize: 5e-05, unit: 'U.S. dollars per Canadian dollar', size: '100,000 Canadian dollars', settles: 'delivery' },
  { symbol: 'ZC', name: 'Corn', group: 'Agriculture', exchange: 'CBOT', pointValue: 50, tickSize: 0.25, unit: 'cents per bushel', size: '5,000 bushels', settles: 'delivery' },
  { symbol: 'MZC', name: 'Micro corn', group: 'Agriculture', exchange: 'CBOT', pointValue: 5, tickSize: 0.5, unit: 'cents per bushel', size: '500 bushels', settles: 'cash', micro: true },
  { symbol: 'ZS', name: 'Soybeans', group: 'Agriculture', exchange: 'CBOT', pointValue: 50, tickSize: 0.25, unit: 'cents per bushel', size: '5,000 bushels', settles: 'delivery' },
  { symbol: 'ZW', name: 'Chicago SRW wheat', group: 'Agriculture', exchange: 'CBOT', pointValue: 50, tickSize: 0.25, unit: 'cents per bushel', size: '5,000 bushels', settles: 'delivery' },
  { symbol: 'ZM', name: 'Soybean meal', group: 'Agriculture', exchange: 'CBOT', pointValue: 100, tickSize: 0.1, unit: 'dollars per short ton', size: '100 short tons', settles: 'delivery' },
  { symbol: 'ZL', name: 'Soybean oil', group: 'Agriculture', exchange: 'CBOT', pointValue: 600, tickSize: 0.01, unit: 'cents per pound', size: '60,000 pounds', settles: 'delivery' },
  { symbol: 'BTC', name: 'Bitcoin', group: 'Crypto', exchange: 'CME', pointValue: 5, tickSize: 5, unit: 'U.S. dollars per bitcoin', size: '5 bitcoin', settles: 'cash' },
  { symbol: 'MBT', name: 'Micro Bitcoin', group: 'Crypto', exchange: 'CME', pointValue: 0.1, tickSize: 5, unit: 'U.S. dollars per bitcoin', size: '0.1 bitcoin', settles: 'cash', micro: true },
  { symbol: 'ETH', name: 'Ether', group: 'Crypto', exchange: 'CME', pointValue: 50, tickSize: 0.5, unit: 'U.S. dollars per ether', size: '50 ether', settles: 'cash' },
  { symbol: 'MET', name: 'Micro Ether', group: 'Crypto', exchange: 'CME', pointValue: 0.1, tickSize: 0.5, unit: 'U.S. dollars per ether', size: '0.1 ether', settles: 'cash', micro: true },
];

export const tickValue = (c: FuturesContract) => Math.round(c.pointValue * c.tickSize * 100000) / 100000;

/** Look a contract up by symbol; an unknown symbol fails the build. */
export function contract(symbol: string): FuturesContract {
  const hit = futuresContracts.find((c) => c.symbol === symbol);
  if (!hit) throw new Error(`Unknown futures contract "${symbol}"`);
  return hit;
}

/** The value of one contract at a price, in dollars. */
export const notional = (symbol: string, price: number) => contract(symbol).pointValue * price;

/** Tick size as plain text without floating-point noise, such as "0.0000005" or "0.25". */
export const formatTick = (c: FuturesContract) => c.tickSize.toLocaleString('en-US', { maximumFractionDigits: 8 });
