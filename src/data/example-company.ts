/**
 * Riverbend Tools: a fictional company used throughout the stock fundamentals lessons. Its
 * statements are internally consistent (tests/fundamentals.test.ts checks that the balance
 * sheets balance and the cash flow statement explains the change in cash), so every lesson can
 * quote the same figures. Money is in millions of dollars; shares are in millions.
 *
 * Any resemblance to a real company is unintended. The figures are invented for teaching.
 */
import type { BalanceSheet, CashFlowStatement, IncomeStatement, MarketData } from '../lib/fundamentals';

export const COMPANY = {
  name: 'Riverbend Tools',
  description: 'a fictional maker of hand and power tools sold through hardware stores and online',
};

export const INCOME: IncomeStatement[] = [
  {
    label: 'Year 1',
    revenue: 800,
    costOfGoodsSold: 480,
    sellingGeneralAdmin: 175,
    researchDevelopment: 30,
    depreciationAmortization: 24,
    interestExpense: 11,
    incomeTax: 16,
    basicShares: 49.5,
    dilutedShares: 50,
  },
  {
    label: 'Year 2',
    revenue: 900,
    costOfGoodsSold: 531,
    sellingGeneralAdmin: 195,
    researchDevelopment: 36,
    depreciationAmortization: 28,
    interestExpense: 10,
    incomeTax: 20,
    basicShares: 49.5,
    dilutedShares: 50,
  },
  {
    label: 'Year 3',
    revenue: 1000,
    costOfGoodsSold: 580,
    sellingGeneralAdmin: 212,
    researchDevelopment: 42,
    depreciationAmortization: 32,
    interestExpense: 9,
    incomeTax: 25,
    basicShares: 49.5,
    dilutedShares: 50,
  },
];

/** Balance sheets at the end of Year 2 and Year 3. */
export const BALANCE: BalanceSheet[] = [
  {
    label: 'End of Year 2',
    cash: 85,
    receivables: 120,
    inventory: 160,
    otherCurrentAssets: 15,
    propertyPlantEquipment: 280,
    goodwillIntangibles: 60,
    payables: 85,
    accruedLiabilities: 35,
    shortTermDebt: 20,
    longTermDebt: 200,
    otherLongTermLiabilities: 30,
    equity: 350,
  },
  {
    label: 'End of Year 3',
    cash: 120,
    receivables: 130,
    inventory: 170,
    otherCurrentAssets: 20,
    propertyPlantEquipment: 300,
    goodwillIntangibles: 60,
    payables: 90,
    accruedLiabilities: 40,
    shortTermDebt: 20,
    longTermDebt: 180,
    otherLongTermLiabilities: 30,
    equity: 440,
  },
];

/** Cash flow statement for Year 3, linking the two balance sheets. */
export const CASH_FLOW: CashFlowStatement = {
  label: 'Year 3',
  netIncome: 100,
  depreciationAmortization: 32,
  stockCompensation: 9.8,
  changeReceivables: -10,
  changeInventory: -10,
  changeOtherCurrentAssets: -5,
  changePayables: 5,
  changeAccrued: 5,
  capitalExpenditures: 52,
  debtRepaid: 20,
  dividendsPaid: 19.8,
  sharesRepurchased: 0,
};

/** Operating cash flow and capital spending in earlier years, for trends. */
export const CASH_HISTORY = [
  { label: 'Year 1', operating: 82, capitalExpenditures: 45 },
  { label: 'Year 2', operating: 101, capitalExpenditures: 48 },
];

export const DIVIDEND_PER_SHARE = 0.4;

/** The share price used in the valuation lessons, at the end of Year 3. */
export const MARKET: MarketData = { price: 40, sharesOutstanding: 49.5 };

/** Analysts' average earnings estimate for Year 4, per diluted share (fictional). */
export const NEXT_YEAR_EPS_ESTIMATE = 2.4;
