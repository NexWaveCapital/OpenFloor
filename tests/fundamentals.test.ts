import { describe, expect, it } from 'vitest';
import { balance, cagr, cashFlow, dcf, income, multiples, peg } from '../src/lib/fundamentals';
import { BALANCE, CASH_FLOW, DIVIDEND_PER_SHARE, INCOME, MARKET } from '../src/data/example-company';

const [, y2, y3] = INCOME;
const [b2, b3] = BALANCE;

describe('example company statements tie together', () => {
  it('each balance sheet balances', () => {
    for (const b of BALANCE) expect(balance(b).imbalance).toBeCloseTo(0, 9);
  });
  it('net income on the cash flow statement matches the income statement', () => {
    expect(CASH_FLOW.netIncome).toBeCloseTo(income(y3!).netIncome, 9);
    expect(CASH_FLOW.depreciationAmortization).toBe(y3!.depreciationAmortization);
  });
  it('the cash flow statement explains the change in cash', () => {
    expect(cashFlow(CASH_FLOW).netChange).toBeCloseTo(b3!.cash - b2!.cash, 9);
  });
  it('working capital changes match the balance sheet movements', () => {
    expect(-CASH_FLOW.changeReceivables).toBeCloseTo(b3!.receivables - b2!.receivables, 9);
    expect(-CASH_FLOW.changeInventory).toBeCloseTo(b3!.inventory - b2!.inventory, 9);
    expect(-CASH_FLOW.changeOtherCurrentAssets).toBeCloseTo(b3!.otherCurrentAssets - b2!.otherCurrentAssets, 9);
    expect(CASH_FLOW.changePayables).toBeCloseTo(b3!.payables - b2!.payables, 9);
    expect(CASH_FLOW.changeAccrued).toBeCloseTo(b3!.accruedLiabilities - b2!.accruedLiabilities, 9);
  });
  it('equity, fixed assets and debt roll forward', () => {
    const c = CASH_FLOW;
    expect(b2!.equity + c.netIncome - c.dividendsPaid - c.sharesRepurchased + c.stockCompensation).toBeCloseTo(b3!.equity, 9);
    expect(b2!.propertyPlantEquipment + c.capitalExpenditures - c.depreciationAmortization).toBeCloseTo(b3!.propertyPlantEquipment, 9);
    expect(balance(b2!).totalDebt - c.debtRepaid).toBeCloseTo(balance(b3!).totalDebt, 9);
  });
  it('dividends paid match the dividend per share', () => {
    expect(DIVIDEND_PER_SHARE * y3!.basicShares).toBeCloseTo(CASH_FLOW.dividendsPaid, 9);
  });
});

describe('ratios and valuation', () => {
  it('computes margins and earnings per share', () => {
    const i = income(y3!);
    expect(i.netIncome).toBe(100);
    expect(i.dilutedEps).toBeCloseTo(2, 9);
    expect(i.operatingMargin).toBeCloseTo(0.134, 9);
    expect(income(y2!).dilutedEps).toBeCloseTo(1.6, 9);
  });
  it('computes market multiples', () => {
    const m = multiples(MARKET, y3!, b3!, CASH_FLOW, { dividendPerShare: DIVIDEND_PER_SHARE });
    expect(m.marketCap).toBeCloseTo(1980, 9);
    expect(m.pe).toBeCloseTo(20, 9);
    expect(m.enterpriseValue).toBeCloseTo(1980 + 200 - 120, 9);
    expect(m.dividendYield).toBeCloseTo(0.01, 9);
  });
  it('computes PEG and growth rates', () => {
    expect(peg(20, 0.2)).toBeCloseTo(1, 9);
    expect(cagr(1.28, 2, 2)).toBeCloseTo(0.25, 9);
    expect(() => peg(20, 0)).toThrow();
  });
  it('discounts cash flows', () => {
    // One year at 10% growth, 10% discount: the cash flow's present value equals the base.
    const d = dcf({ baseCashFlow: 100, growth: 0.1, years: 1, terminalGrowth: 0, discountRate: 0.1, netDebt: 0, shares: 1 });
    expect(d.rows[0]!.presentValue).toBeCloseTo(100, 9);
    expect(d.terminalValue).toBeCloseTo(1100, 9);
    expect(d.enterpriseValue).toBeCloseTo(100 + 1000, 9);
    expect(() => dcf({ baseCashFlow: 1, growth: 0, years: 1, terminalGrowth: 0.1, discountRate: 0.1, netDebt: 0, shares: 1 })).toThrow();
  });
});
