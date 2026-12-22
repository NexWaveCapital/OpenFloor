import type { Level } from '../config/site';
import type { IconName } from '../components/ui/icons';

/**
 * Guided learning paths. Each step is a syllabus topic as "section/slug"; steps whose
 * lesson is not yet written show as "in development" and are not links.
 */
export interface LearningPath {
  id: string;
  title: string;
  level: Level;
  icon: IconName;
  tone: 'stocks' | 'options' | 'futures' | 'brand';
  summary: string;
  steps: string[];
  tool?: string;
}

export const learningPaths: LearningPath[] = [
  {
    id: 'start-here',
    title: 'Start here: how markets work',
    level: 'beginner',
    icon: 'foundations',
    tone: 'brand',
    summary: 'The vocabulary and mechanics behind every trade, in the order you need them.',
    steps: [
      'foundations/what-is-a-financial-market',
      'foundations/exchanges-and-market-participants',
      'foundations/bid-ask-spread-and-liquidity',
      'foundations/market-limit-and-stop-orders',
      'foundations/volume-and-volatility',
      'foundations/trading-sessions-and-market-hours',
    ],
  },
  {
    id: 'first-stock-trade',
    title: 'Your first stock trade, explained',
    level: 'beginner',
    icon: 'stocks',
    tone: 'stocks',
    summary: 'From what a share is to sizing a position so one bad trade cannot hurt you much.',
    steps: [
      'stocks/what-is-a-stock',
      'stocks/stock-exchanges',
      'stocks/stock-order-types',
      'stocks/long-and-short-positions',
      'risk-management/position-sizing',
      'risk-management/stop-loss-placement',
    ],
    tool: '/tools/position-size-calculator/',
  },
  {
    id: 'options-from-zero',
    title: 'Options from zero',
    level: 'beginner',
    icon: 'options',
    tone: 'options',
    summary: 'Calls and puts, strikes and expirations, and how to read a payoff diagram.',
    steps: [
      'options/what-are-options',
      'options/calls-and-puts',
      'options/strike-price',
      'options/intrinsic-and-extrinsic-value',
      'options/itm-atm-and-otm',
      'options/option-chains',
    ],
    tool: '/tools/option-payoff-calculator/',
  },
  {
    id: 'futures-foundations',
    title: 'Futures foundations',
    level: 'beginner',
    icon: 'futures',
    tone: 'futures',
    summary: 'What a contract obliges you to do and what each tick really costs.',
    steps: [
      'futures/what-are-futures',
      'futures/contract-specifications',
      'futures/tick-value',
      'futures/initial-and-maintenance-margin',
      'futures/mark-to-market',
      'futures/contract-rollover',
    ],
    tool: '/tools/futures-contract-calculator/',
  },
  {
    id: 'steady-decisions',
    title: 'Steady decisions',
    level: 'beginner',
    icon: 'mind',
    tone: 'brand',
    summary: 'The mistakes nearly every new trader makes, and the habits that prevent them.',
    steps: [
      'psychology/trading-discipline',
      'psychology/emotional-decision-making',
      'psychology/fomo',
      'psychology/revenge-trading',
      'psychology/overtrading',
      'psychology/keeping-a-trading-journal',
    ],
    tool: '/tools/pre-trade-checklist/',
  },
  {
    id: 'reading-price-and-volume',
    title: 'Reading price and volume',
    level: 'intermediate',
    icon: 'chart',
    tone: 'brand',
    summary: 'Structure, levels and volume before any indicator.',
    steps: [
      'technical-analysis/price-action',
      'technical-analysis/higher-highs-and-higher-lows',
      'technical-analysis/support-and-resistance-levels',
      'technical-analysis/breakouts-and-retests',
      'technical-analysis/reading-volume',
      'technical-analysis/multi-timeframe-analysis',
    ],
  },
  {
    id: 'options-greeks',
    title: 'The Greeks and volatility',
    level: 'intermediate',
    icon: 'options',
    tone: 'options',
    summary: 'Why an option’s price moves when the stock does not.',
    steps: [
      'options/delta',
      'options/gamma',
      'options/theta',
      'options/vega',
      'options/implied-volatility',
      'options/volatility-crush',
    ],
  },
  {
    id: 'risk-first',
    title: 'Risk first',
    level: 'intermediate',
    icon: 'shield',
    tone: 'brand',
    summary: 'Sizing, expectancy and drawdowns: the arithmetic of staying in the game.',
    steps: [
      'risk-management/risk-per-trade',
      'risk-management/position-sizing',
      'risk-management/risk-reward-ratio',
      'risk-management/expectancy',
      'risk-management/drawdowns-and-recovery',
      'psychology/keeping-a-trading-journal',
    ],
    tool: '/tools/drawdown-simulator/',
  },
  {
    id: 'order-flow',
    title: 'Order flow and auction theory',
    level: 'advanced',
    icon: 'futures',
    tone: 'futures',
    summary: 'How futures traders read who is in control of the auction.',
    steps: [
      'futures/volume-profile',
      'futures/market-profile',
      'futures/auction-market-theory',
      'futures/order-flow-analysis',
      'futures/absorption',
      'futures/delta-divergence',
    ],
  },
  {
    id: 'stock-portfolio',
    title: 'From stock picks to a portfolio',
    level: 'advanced',
    icon: 'stocks',
    tone: 'stocks',
    summary: 'Read the whole market, value a company, then weight, size and hedge what you own.',
    steps: [
      'stocks/market-breadth',
      'stocks/relative-strength',
      'stocks/advanced-valuation',
      'stocks/correlation',
      'stocks/portfolio-construction',
      'stocks/position-sizing-for-stock-traders',
      'stocks/hedging-a-stock-portfolio',
    ],
    tool: '/tools/position-size-calculator/',
  },
  {
    id: 'volatility-trading',
    title: 'Trading volatility',
    level: 'advanced',
    icon: 'layers',
    tone: 'options',
    summary: 'Skew, term structure and positioning the whole book by its Greeks.',
    steps: [
      'options/skew-and-term-structure',
      'options/volatility-trading',
      'options/portfolio-greeks',
      'options/gamma-exposure',
      'options/dealer-positioning-concepts',
    ],
  },
  {
    id: 'systematic',
    title: 'From idea to tested system',
    level: 'advanced',
    icon: 'route',
    tone: 'brand',
    summary: 'Write the rules down and test them without fooling yourself.',
    steps: [
      'strategies/writing-a-trading-plan',
      'strategies/backtesting-basics',
      'strategies/strategy-performance-metrics',
      'strategies/overfitting-and-curve-fitting',
      'strategies/forward-testing-and-paper-trading',
    ],
    tool: '/tools/trading-journal-template/',
  },
];
