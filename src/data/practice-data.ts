/**
 * The downloadable practice data: simulated markets as CSV files. Most of them are the very markets
 * behind the figures in the backtesting lessons, so a reader who follows a lesson's rule on the file
 * gets the lesson's result. tests/practice-data.test.ts checks that against the published figures.
 */
import { TRADING_DAYS } from '../lib/backtest';
import { clock, dailyBars, futuresSessions, monthEnds, toCsv, weekdays, type Cell, type PriceBar } from '../lib/practice-data';
import { blackScholes } from '../lib/pricing';
import { ROLL, rollContracts, sampleTrades, walkMarket } from './futures-testing';
import { PUT_TEST, putMarket, PUT_SKEW } from './options-advanced';
import { companies, SURVIVAL } from './stocks-advanced';
import { marketA, OVERFIT_SEED, randomMarket } from './testing-examples';

export interface Dataset {
  id: string;
  file: string;
  title: string;
  /** One or two sentences: what the market is and what it is good for. */
  summary: string;
  tone: 'stocks' | 'options' | 'futures' | 'brand';
  /** What one row stands for, such as "trading days". */
  unit: string;
  header: string[];
  rows: Cell[][];
  /** Every column that needs an explanation, as [name, meaning]. */
  columns: [string, string][];
}

/** Four decimals: enough for a reader's result to match the lesson to the dollar. */
const p4 = (x: number) => x.toFixed(4);

const OHLCV = ['Date', 'Open', 'High', 'Low', 'Close', 'Volume'];
const OHLCV_COLUMNS: [string, string][] = [
  ['Date', 'An invented weekday, year-month-day. There are no holidays.'],
  ['Open, High, Low, Close', 'Prices of the day in dollars, with four decimals.'],
  ['Volume', 'Shares traded, also invented.'],
];

function daily(closes: number[], vol: number, seed: number): Cell[][] {
  const dates = weekdays(closes.length);
  return dailyBars(closes, { vol, seed, volume: 4_000_000 }).map((b, i) => [dates[i]!, p4(b.o), p4(b.h), p4(b.l), p4(b.c), b.v]);
}

/** Strikes of the put file, as a percentage of that day's index. */
export const PUT_STRIKES = [100, 96, 92] as const;

function putRows(): Cell[][] {
  const { closes, vols } = putMarket();
  const dates = weekdays(closes.length);
  return closes.map((close, i) => {
    const spot = Number(p4(close));
    const vol = Number(p4(vols[i]! + PUT_SKEW));
    const puts = PUT_STRIKES.flatMap((k) => {
      const strike = (spot * k) / 100;
      return [p4(strike), p4(blackScholes({ type: 'put', spot, strike, years: PUT_TEST.month / TRADING_DAYS, vol, rate: 0.04 }).price)];
    });
    return [dates[i]!, p4(spot), p4(vol), ...puts];
  });
}

const list = companies();
const companyId = (k: number) => `C${String(k + 1).padStart(3, '0')}`;

function companyPrices(): Cell[][] {
  return monthEnds(SURVIVAL.months + 1).map((date, m) => [date, ...list.map((c) => (m < c.prices.length ? p4(c.prices[m]!) : null))]);
}

function companyList(): Cell[][] {
  const dates = monthEnds(SURVIVAL.months + 1);
  return list.map((c, k) => [companyId(k), c.shares.toFixed(2), c.failed ? 'Delisted' : 'Listed', dates[c.prices.length - 1]!]);
}

function crudeRows(): Cell[][] {
  const dates = weekdays(ROLL.days + 1);
  return rollContracts().flatMap(({ contract, last, prices }) =>
    prices.map(({ day, price }) => [dates[day]!, `SIM${String(contract + 1).padStart(2, '0')}`, last - day, p4(price)]),
  );
}

/** An invented index future that trades in quarter points, at $5 a point like a micro contract. */
export const INDEX_FUTURE = { seed: 2101, sessions: 120, start: 6000, tick: 0.25, dailyVol: 0.006, trendDays: 0.3, drift: 1, volume: 900_000, pointValue: 5 } as const;

function sessionRows(): Cell[][] {
  const dates = weekdays(INDEX_FUTURE.sessions);
  const two = (x: number) => x.toFixed(2);
  return futuresSessions(INDEX_FUTURE).flatMap((bars: PriceBar[], s) => bars.map((b, i) => [dates[s]!, clock(i), two(b.o), two(b.h), two(b.l), two(b.c), b.v]));
}

export const DATASETS: Dataset[] = [
  {
    id: 'trend',
    file: 'openfloor-sim-trend-market.csv',
    title: 'Market with trends',
    summary: 'Ten years of an index that switches between rising and falling phases. It is the market of the lesson on backtesting basics.',
    tone: 'brand',
    unit: 'trading days',
    header: OHLCV,
    rows: daily(marketA, 0.16, 401),
    columns: OHLCV_COLUMNS,
  },
  {
    id: 'random',
    file: 'openfloor-sim-random-market.csv',
    title: 'Market with no pattern',
    summary: 'Ten years in which every move was drawn by chance. No rule can have an edge here, so any winner you find is luck.',
    tone: 'brand',
    unit: 'trading days',
    header: OHLCV,
    rows: daily(randomMarket(OVERFIT_SEED), 0.16, 402),
    columns: OHLCV_COLUMNS,
  },
  {
    id: 'walk',
    file: 'openfloor-sim-walk-forward-market.csv',
    title: 'Market for walk-forward tests',
    summary: 'Almost twelve years with rising and falling spells: enough for eight rounds of choosing settings on three years and trading the next one.',
    tone: 'futures',
    unit: 'trading days',
    header: OHLCV,
    rows: daily(walkMarket, 0.16, 403),
    columns: OHLCV_COLUMNS,
  },
  {
    id: 'crude',
    file: 'openfloor-sim-crude-contracts.csv',
    title: 'Twelve monthly futures contracts',
    summary: 'A year of a simulated crude oil market in contango, contract by contract, so that you can join the contracts yourself.',
    tone: 'futures',
    unit: 'contract prices',
    header: ['Date', 'Contract', 'DaysLeft', 'Price'],
    rows: crudeRows(),
    columns: [
      ['Date', 'An invented weekday.'],
      ['Contract', 'SIM01 expires first, SIM12 last. Up to 42 days of each contract are included, so they overlap.'],
      ['DaysLeft', 'Trading days until this contract expires. 0 is its last day.'],
      ['Price', 'Settlement price in dollars a barrel. One contract is 1,000 barrels.'],
    ],
  },
  {
    id: 'sessions',
    file: 'openfloor-sim-index-future-5min.csv',
    title: 'Index future, five-minute bars',
    summary: `${INDEX_FUTURE.sessions} regular sessions from 9:30 to 16:00 of a simulated index future with $5 a point. About a third of the days trend and the rest do not.`,
    tone: 'futures',
    unit: 'five-minute bars',
    header: ['Date', 'Time', 'Open', 'High', 'Low', 'Close', 'Volume'],
    rows: sessionRows(),
    columns: [
      ['Date, Time', 'The session, and the start of the bar in New York time. The bar at 15:55 closes the session at 16:00.'],
      ['Open, High, Low, Close', 'Prices in index points, in steps of 0.25. One point is $5 a contract.'],
      ['Volume', 'Contracts traded in the bar.'],
    ],
  },
  {
    id: 'trades',
    file: 'openfloor-sim-trade-list.csv',
    title: 'List of 300 trades',
    summary: 'Results of one simulated strategy, in R. The first 60 are the trades that the futures lesson resamples.',
    tone: 'futures',
    unit: 'trades',
    header: ['Trade', 'ResultR'],
    rows: sampleTrades(300, 5).map((r, i) => [i + 1, p4(r)]),
    columns: [
      ['Trade', 'Number of the trade, in the order taken.'],
      ['ResultR', 'Result as a multiple of the amount risked. −1 is a loss of exactly the planned risk.'],
    ],
  },
  {
    id: 'companies',
    file: 'openfloor-sim-400-companies.csv',
    title: '400 companies, month by month',
    summary: 'Ten years of prices for 400 invented companies, including the 33 that failed. The set shows what survivorship bias does.',
    tone: 'stocks',
    unit: 'month ends',
    header: ['Date', ...list.map((_, k) => companyId(k))],
    rows: companyPrices(),
    columns: [
      ['Date', 'The last day of the month.'],
      ['C001 to C400', 'Price of each company in dollars. When a company is delisted, its last price is what holders got back, after a loss of 70%. Later cells are empty.'],
    ],
  },
  {
    id: 'company-list',
    file: 'openfloor-sim-400-companies-list.csv',
    title: 'List of the 400 companies',
    summary: 'Shares outstanding and final status of each company in the price file, for ranking by size and for finding the failures.',
    tone: 'stocks',
    unit: 'companies',
    header: ['Company', 'SharesMillions', 'StatusAtEnd', 'LastMonth'],
    rows: companyList(),
    columns: [
      ['Company', 'Matches the column in the price file.'],
      ['SharesMillions', 'Shares outstanding, in millions. Multiply by the price for the market value.'],
      ['StatusAtEnd', 'Listed or Delisted at the end of the ten years. A rule must not use it, because nobody knew it at the time.'],
      ['LastMonth', 'Date of the last price.'],
    ],
  },
  {
    id: 'puts',
    file: 'openfloor-sim-index-puts.csv',
    title: 'Index with put prices',
    summary: 'Ten years of an index, five quiet ones and then a crash, with the price of three 21-day puts on every day.',
    tone: 'options',
    unit: 'trading days',
    header: ['Date', 'Close', 'PutVol', ...PUT_STRIKES.flatMap((k) => [`Strike${k}`, `Put${k}`])],
    rows: putRows(),
    columns: [
      ['Date, Close', 'An invented weekday and the index at the close.'],
      ['PutVol', 'Yearly volatility used to price the puts that day: 0.18 is 18%.'],
      ['Strike100, Strike96, Strike92', 'Strikes at 100%, 96% and 92% of the close.'],
      ['Put100, Put96, Put92', 'Theoretical price of a European put that expires 21 trading days later, from the Black-Scholes model at a 4% interest rate. No bid-ask spread is included.'],
    ],
  },
];

export const datasetById = new Map(DATASETS.map((d) => [d.id, d]));

const texts = new Map<string, string>();

/** The content of one file. */
export function datasetCsv(id: string): string {
  const d = datasetById.get(id);
  if (!d) throw new Error(`Unknown practice dataset "${id}"`);
  let text = texts.get(id);
  if (!text) texts.set(id, (text = toCsv(d.header, d.rows)));
  return text;
}

export const FILES_AT = '/downloads/practice-data/';
export const datasetHref = (d: Dataset) => `${FILES_AT}${d.file}`;
