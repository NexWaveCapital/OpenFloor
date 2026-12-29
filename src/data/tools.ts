import type { IconName } from '../components/ui/icons';

export interface Tool {
  title: string;
  href: string;
  summary: string;
  icon: IconName;
  tone: 'stocks' | 'options' | 'futures' | 'brand';
  /** Which markets the tool serves. */
  markets: string[];
  /** How it is used, when it is not a calculator that runs in the browser. */
  use?: string;
}

export const tools: Tool[] = [
  {
    title: 'Position size calculator',
    href: '/tools/position-size-calculator/',
    summary: 'Turn an account size, a risk percentage and a stop into a share or contract count.',
    icon: 'shield',
    tone: 'stocks',
    markets: ['Stocks', 'Futures'],
  },
  {
    title: 'Option payoff calculator',
    href: '/tools/option-payoff-calculator/',
    summary: 'Build a position of up to six legs and see its profit and loss at expiration and on earlier days.',
    icon: 'options',
    tone: 'options',
    markets: ['Options'],
  },
  {
    title: 'Option pricing and Greeks calculator',
    href: '/tools/option-pricing-calculator/',
    summary: 'Price a call or put with the Black-Scholes model and see its delta, gamma, theta, vega and rho.',
    icon: 'scale',
    tone: 'options',
    markets: ['Options'],
  },
  {
    title: 'Expected move calculator',
    href: '/tools/expected-move-calculator/',
    summary: 'Turn implied volatility or a straddle price into the price range options are pricing in.',
    icon: 'target',
    tone: 'options',
    markets: ['Options', 'Stocks', 'Futures'],
  },
  {
    title: 'Time decay explorer',
    href: '/tools/time-decay-explorer/',
    summary: 'See how an option loses value day by day as expiration approaches, with the stock price held still.',
    icon: 'clock',
    tone: 'options',
    markets: ['Options'],
  },
  {
    title: 'Futures contract calculator',
    href: '/tools/futures-contract-calculator/',
    summary: 'Ticks, points, dollar P&L and notional value for common futures contracts.',
    icon: 'futures',
    tone: 'futures',
    markets: ['Futures'],
  },
  {
    title: 'Drawdown simulator',
    href: '/tools/drawdown-simulator/',
    summary: 'Run 2,000 simulated accounts to see the drawdowns, losing streaks and risk of ruin behind any win rate and risk per trade.',
    icon: 'chart',
    tone: 'brand',
    markets: ['All markets'],
  },
  {
    title: 'Trading journal template',
    href: '/tools/trading-journal-template/',
    summary: 'A free journal to print or open in a spreadsheet. The spreadsheet works out each result in R and your expectancy.',
    icon: 'book',
    tone: 'brand',
    markets: ['All markets'],
  },
  {
    title: 'Pre-trade checklist',
    href: '/tools/pre-trade-checklist/',
    summary: 'Twelve yes-or-no questions to answer before every order, with room for your own rules. Use it on screen or print it.',
    icon: 'checkCircle',
    tone: 'brand',
    markets: ['All markets'],
  },
  {
    title: 'Backtesting practice data',
    href: '/tools/backtesting-practice-data/',
    summary: 'Simulated markets as free CSV files, with ten exercises and a checker that recognizes common backtesting mistakes.',
    icon: 'layers',
    tone: 'brand',
    markets: ['All markets'],
    use: 'Files to download',
  },
];
