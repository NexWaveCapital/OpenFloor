/**
 * Financial statement arithmetic for the stock lessons: totals and subtotals derived from line
 * items, the common ratios, and a simple discounted cash flow model. Lessons quote numbers from
 * these functions applied to one fictional company (src/data/example-company.ts), so the
 * statements, ratios and valuation always agree with each other.
 *
 * Money is in millions of dollars unless a name says per share. Rates are decimals.
 */

export interface IncomeStatement {
  label: string;
  revenue: number;
  costOfGoodsSold: number;
  sellingGeneralAdmin: number;
  researchDevelopment: number;
  depreciationAmortization: number;
  interestExpense: number;
  incomeTax: number;
  /** Weighted average shares, millions. */
  basicShares: number;
  dilutedShares: number;
}

export interface BalanceSheet {
  label: string;
  cash: number;
  receivables: number;
  inventory: number;
  otherCurrentAssets: number;
  propertyPlantEquipment: number;
  goodwillIntangibles: number;
  payables: number;
  accruedLiabilities: number;
  shortTermDebt: number;
  longTermDebt: number;
  otherLongTermLiabilities: number;
  equity: number;
}

export interface CashFlowStatement {
  label: string;
  netIncome: number;
  depreciationAmortization: number;
  stockCompensation: number;
  /** Changes in working capital items, as cash effects: an increase in receivables is negative. */
  changeReceivables: number;
  changeInventory: number;
  changeOtherCurrentAssets: number;
  changePayables: number;
  changeAccrued: number;
  capitalExpenditures: number;
  debtRepaid: number;
  dividendsPaid: number;
  sharesRepurchased: number;
}

export function income(s: IncomeStatement) {
  const grossProfit = s.revenue - s.costOfGoodsSold;
  const operatingExpenses = s.sellingGeneralAdmin + s.researchDevelopment + s.depreciationAmortization;
  const operatingIncome = grossProfit - operatingExpenses;
  const pretaxIncome = operatingIncome - s.interestExpense;
  const netIncome = pretaxIncome - s.incomeTax;
  return {
    grossProfit,
    operatingExpenses,
    operatingIncome,
    pretaxIncome,
    netIncome,
    ebitda: operatingIncome + s.depreciationAmortization,
    grossMargin: grossProfit / s.revenue,
    operatingMargin: operatingIncome / s.revenue,
    netMargin: netIncome / s.revenue,
    taxRate: s.incomeTax / pretaxIncome,
    basicEps: netIncome / s.basicShares,
    dilutedEps: netIncome / s.dilutedShares,
  };
}

export function balance(b: BalanceSheet) {
  const currentAssets = b.cash + b.receivables + b.inventory + b.otherCurrentAssets;
  const totalAssets = currentAssets + b.propertyPlantEquipment + b.goodwillIntangibles;
  const currentLiabilities = b.payables + b.accruedLiabilities + b.shortTermDebt;
  const totalLiabilities = currentLiabilities + b.longTermDebt + b.otherLongTermLiabilities;
  const totalDebt = b.shortTermDebt + b.longTermDebt;
  return {
    currentAssets,
    totalAssets,
    currentLiabilities,
    totalLiabilities,
    totalDebt,
    netDebt: totalDebt - b.cash,
    workingCapital: currentAssets - currentLiabilities,
    currentRatio: currentAssets / currentLiabilities,
    quickRatio: (b.cash + b.receivables) / currentLiabilities,
    debtToEquity: totalDebt / b.equity,
    liabilitiesToEquity: totalLiabilities / b.equity,
    /** Assets minus liabilities minus equity: zero when the sheet balances. */
    imbalance: totalAssets - totalLiabilities - b.equity,
  };
}

export function cashFlow(c: CashFlowStatement) {
  const workingCapital = c.changeReceivables + c.changeInventory + c.changeOtherCurrentAssets + c.changePayables + c.changeAccrued;
  const operating = c.netIncome + c.depreciationAmortization + c.stockCompensation + workingCapital;
  const investing = -c.capitalExpenditures;
  const financing = -c.debtRepaid - c.dividendsPaid - c.sharesRepurchased;
  return {
    workingCapital,
    operating,
    investing,
    financing,
    netChange: operating + investing + financing,
    freeCashFlow: operating - c.capitalExpenditures,
  };
}

export interface MarketData {
  price: number;
  /** Shares outstanding at the balance-sheet date, millions. */
  sharesOutstanding: number;
}

/** Valuation multiples from a price, the latest statements and an optional earnings estimate. */
export function multiples(m: MarketData, is: IncomeStatement, bs: BalanceSheet, cf: CashFlowStatement, opts: { dividendPerShare?: number } = {}) {
  const i = income(is);
  const b = balance(bs);
  const c = cashFlow(cf);
  const marketCap = m.price * m.sharesOutstanding;
  const enterpriseValue = marketCap + b.totalDebt - bs.cash;
  return {
    marketCap,
    enterpriseValue,
    pe: m.price / i.dilutedEps,
    priceToSales: marketCap / is.revenue,
    priceToBook: marketCap / bs.equity,
    bookValuePerShare: bs.equity / m.sharesOutstanding,
    evToEbitda: enterpriseValue / i.ebitda,
    evToSales: enterpriseValue / is.revenue,
    freeCashFlowYield: c.freeCashFlow / marketCap,
    earningsYield: i.dilutedEps / m.price,
    dividendYield: opts.dividendPerShare != null ? opts.dividendPerShare / m.price : undefined,
  };
}

/** P/E divided by the expected annual earnings growth in percent (20% growth is 20). */
export function peg(pe: number, growthRate: number): number {
  if (growthRate <= 0) throw new Error('PEG needs positive growth');
  return pe / (growthRate * 100);
}

/** Compound annual growth rate between two values over a number of years. */
export function cagr(start: number, end: number, years: number): number {
  return (end / start) ** (1 / years) - 1;
}

export interface DcfInput {
  /** Free cash flow in the year just ended. */
  baseCashFlow: number;
  /** Growth rate for each explicit forecast year. */
  growth: number;
  years: number;
  /** Growth after the forecast, used in the terminal value. Must be below the discount rate. */
  terminalGrowth: number;
  discountRate: number;
  netDebt: number;
  shares: number;
}

/** A two-stage discounted cash flow model with a Gordon growth terminal value. */
export function dcf(d: DcfInput) {
  if (d.terminalGrowth >= d.discountRate) throw new Error('terminal growth must be below the discount rate');
  const rows: { year: number; cashFlow: number; factor: number; presentValue: number }[] = [];
  let cf = d.baseCashFlow;
  for (let y = 1; y <= d.years; y++) {
    cf *= 1 + d.growth;
    const factor = 1 / (1 + d.discountRate) ** y;
    rows.push({ year: y, cashFlow: cf, factor, presentValue: cf * factor });
  }
  const last = rows[rows.length - 1]!;
  const terminalValue = (last.cashFlow * (1 + d.terminalGrowth)) / (d.discountRate - d.terminalGrowth);
  const terminalPresentValue = terminalValue * last.factor;
  const forecastPresentValue = rows.reduce((s, r) => s + r.presentValue, 0);
  const enterpriseValue = forecastPresentValue + terminalPresentValue;
  const equityValue = enterpriseValue - d.netDebt;
  return {
    rows,
    terminalValue,
    terminalPresentValue,
    forecastPresentValue,
    enterpriseValue,
    equityValue,
    perShare: equityValue / d.shares,
    terminalShare: terminalPresentValue / enterpriseValue,
  };
}
