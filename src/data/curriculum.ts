import type { Level } from '../config/site';
import type { CurriculumSectionId } from './sections';

/**
 * The full syllabus, taken from the project brief. A topic becomes a live lesson when a
 * file exists at src/content/lessons/<section>/<slug>.mdx; until then it is listed as
 * "in development" and is never rendered as a link.
 */
export interface Topic {
  title: string;
  slug: string;
}

export interface Track {
  id: string;
  title: string;
  level: Level;
  summary: string;
  topics: Topic[];
}

export interface Curriculum {
  section: CurriculumSectionId;
  /** Shown at the top of the section hub. */
  intro: string;
  tracks: Track[];
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** A topic from its title, with an optional explicit slug. */
function t(title: string, slug?: string): Topic {
  return { title, slug: slug ?? slugify(title) };
}

function topics(...items: Array<string | Topic>): Topic[] {
  return items.map((i) => (typeof i === 'string' ? t(i) : i));
}

export const curricula: Record<CurriculumSectionId, Curriculum> = {
  foundations: {
    section: 'foundations',
    intro:
      'Start here if you are new. These lessons explain what a market is, who is on the other side of your trade, how an order turns into a fill, and which economic forces move prices. Everything else in the academy builds on them.',
    tracks: [
      {
        id: 'markets-and-participants',
        title: 'Markets and participants',
        level: 'beginner',
        summary: 'What a market is and who trades in it.',
        topics: topics(
          'What is a financial market?',
          'Primary and secondary markets',
          'Exchanges and market participants',
          'Retail and institutional traders',
          'Market makers',
          'Brokers and clearing houses',
        ),
      },
      {
        id: 'orders-and-prices',
        title: 'Orders, prices and liquidity',
        level: 'beginner',
        summary: 'How quotes, orders and fills actually work.',
        topics: topics(
          'Bid, ask, spread and liquidity',
          t('Market orders, limit orders and stop orders', 'market-limit-and-stop-orders'),
          'Price discovery',
          'Volume and volatility',
          'Bull, bear and sideways markets',
          'Market structure',
          'Trading sessions and market hours',
        ),
      },
      {
        id: 'economy-and-markets',
        title: 'The economy and the markets',
        level: 'intermediate',
        summary: 'The data and institutions that move every asset class.',
        topics: topics(
          'Economic indicators',
          'GDP, inflation and employment',
          'The Federal Reserve and interest rates',
          'Central bank policy',
          'Global financial markets',
          'Asset-class correlations',
        ),
      },
    ],
  },

  stocks: {
    section: 'stocks',
    intro:
      'Stocks are where most people start. This track goes from what a share actually is, through reading a company and a chart, to the portfolio and systems work that professional traders do.',
    tracks: [
      {
        id: 'beginner',
        title: 'Beginner',
        level: 'beginner',
        summary: 'Shares, exchanges, funds and your first orders.',
        topics: topics(
          'What is a stock?',
          'How companies issue shares',
          'Stock exchanges',
          'Common and preferred stock',
          'ETFs and index funds',
          'Market capitalization',
          'Dividends',
          'Trading versus investing',
          'Long and short positions',
          'Stock order types',
        ),
      },
      {
        id: 'intermediate',
        title: 'Intermediate',
        level: 'intermediate',
        summary: 'Reading a company and reading a chart.',
        topics: topics(
          'Fundamental analysis',
          'Financial statements',
          'Revenue, earnings and EPS',
          'P/E and PEG ratios',
          'Balance sheets',
          'Cash flow',
          'Company valuation',
          'Technical analysis for stocks',
          'Candlesticks',
          'Support and resistance',
          'Trend analysis',
          'Moving averages',
          'VWAP',
          'Volume analysis',
          'Breakouts and reversals',
          'Gap trading',
          'Day trading and swing trading',
        ),
      },
      {
        id: 'advanced',
        title: 'Advanced',
        level: 'advanced',
        summary: 'Market-wide context, portfolios and systematic trading.',
        topics: topics(
          'Institutional ownership',
          'Sector rotation',
          'Market breadth',
          'Relative strength',
          'Correlation',
          'Advanced valuation',
          'Earnings analysis',
          'Portfolio construction',
          'Hedging a stock portfolio',
          'Position sizing for stock traders',
          'Algorithmic trading',
          'Backtesting',
          'Trading systems',
        ),
      },
    ],
  },

  options: {
    section: 'options',
    intro:
      'Options let you trade direction, time and volatility separately, which is why they reward careful study. Every strategy lesson covers the same twelve points, from market outlook to early-assignment risk, with a worked numerical example and an original payoff diagram.',
    tracks: [
      {
        id: 'beginner',
        title: 'Beginner',
        level: 'beginner',
        summary: 'The contract, its parts and how to read an option chain.',
        topics: topics(
          'What are options?',
          'Calls and puts',
          'Option buyers and sellers',
          'Strike price',
          'Expiration',
          'Premium',
          'Intrinsic and extrinsic value',
          'ITM, ATM and OTM',
          'Exercise and assignment',
          'American and European options',
          'Option chains',
          'Bid, ask and open interest',
        ),
      },
      {
        id: 'intermediate',
        title: 'Intermediate',
        level: 'intermediate',
        summary: 'The Greeks, volatility and how options are priced.',
        topics: topics(
          'Delta',
          'Gamma',
          'Theta',
          'Vega',
          'Rho',
          'Implied volatility',
          'Historical volatility',
          'IV Rank and IV Percentile',
          'Time decay',
          'Volatility crush',
          'Put-call parity',
          'Probability of profit',
          'Expected move',
          'Option pricing models',
          'Liquidity and spreads in options',
        ),
      },
      {
        id: 'strategies',
        title: 'Strategies',
        level: 'intermediate',
        summary: 'Nineteen strategies, each covered on the same twelve points.',
        topics: topics(
          'Long calls',
          'Long puts',
          'Covered calls',
          'Cash-secured puts',
          'Protective puts',
          'Bull call spreads',
          'Bear put spreads',
          'Bull put spreads',
          'Bear call spreads',
          'Iron condors',
          'Iron butterflies',
          'Straddles',
          'Strangles',
          'Calendar spreads',
          'Diagonal spreads',
          'Ratio spreads',
          'Backspreads',
          'Synthetic positions',
          'Collar strategies',
        ),
      },
      {
        id: 'advanced',
        title: 'Advanced',
        level: 'advanced',
        summary: 'Volatility surfaces, portfolio Greeks and dealer positioning.',
        topics: topics(
          'Multi-leg strategy analysis',
          'Volatility trading',
          'Skew and term structure',
          'Portfolio Greeks',
          'Gamma exposure',
          'Dealer positioning concepts',
          'Options flow interpretation',
          'Hedging with options',
          'Earnings strategies and risks',
          'Assignment and expiration risk',
          'Risk and reward modeling',
          'Options strategy backtesting',
        ),
      },
    ],
  },

  futures: {
    section: 'futures',
    intro:
      'Futures are standardized, leveraged and traded nearly around the clock. Learn the contract mechanics first, because tick values and margin decide how much each point really costs, then move on to volume profile, order flow and auction market theory.',
    tracks: [
      {
        id: 'beginner',
        title: 'Beginner',
        level: 'beginner',
        summary: 'Contracts, ticks, margin and settlement.',
        topics: topics(
          'What are futures?',
          'History of futures markets',
          'Exchanges and clearing',
          'Standardized contracts',
          'Futures versus stocks',
          'Futures versus options',
          'Contract specifications',
          'Tick size',
          'Tick value',
          'Point value',
          'Notional value',
          'Initial and maintenance margin',
          'Leverage',
          'Mark-to-market',
          'Expiration',
          'Settlement',
          'Contract rollover',
        ),
      },
      {
        id: 'instruments',
        title: 'Futures instruments',
        level: 'beginner',
        summary: 'The major contract families and what moves them.',
        topics: topics(
          'Equity index futures',
          'E-mini contracts',
          'Micro contracts',
          'Nasdaq-100 futures',
          'S&P 500 futures',
          'Dow futures',
          'Russell 2000 futures',
          'Treasury futures',
          'Currency futures',
          'Energy futures',
          'Agricultural futures',
          'Metals futures',
          'Cryptocurrency futures',
        ),
      },
      {
        id: 'intermediate',
        title: 'Intermediate',
        level: 'intermediate',
        summary: 'Reading the order book, volume and the session.',
        topics: topics(
          'Futures order types',
          'Market depth',
          'The DOM',
          'Time and sales',
          'Volume in futures',
          'Open interest',
          'Bid and ask volume',
          'Delta',
          'Cumulative volume delta',
          'Footprint charts',
          'Volume profile',
          'VWAP for futures traders',
          'Market profile',
          'Value area',
          'Point of control',
          'Initial balance',
          'Opening range',
          'Globex and regular trading hours',
          'Contango and backwardation',
          'Basis and spreads',
        ),
      },
      {
        id: 'advanced',
        title: 'Advanced',
        level: 'advanced',
        summary: 'Order flow, auction theory and validated systems.',
        topics: topics(
          'Order flow analysis',
          'Auction market theory',
          'Market structure in futures',
          'Liquidity concepts',
          'Absorption',
          'Exhaustion',
          'Imbalances',
          'Delta divergence',
          'Failed breakouts',
          'Institutional participation',
          'Volume profile strategies',
          'Market profile strategies',
          'Scalping',
          'Day trading futures',
          'Swing trading futures',
          'Spread trading',
          'Hedging with futures',
          'Quantitative analysis',
          'Automated futures strategies',
          'Backtesting and statistical validation',
        ),
      },
    ],
  },

  'technical-analysis': {
    section: 'technical-analysis',
    intro:
      'Technical analysis here starts with what price and volume are doing, and only then adds indicators. Indicators summarize price; they cannot replace understanding it. Every concept applies to stocks, options underlyings and futures alike.',
    tracks: [
      {
        id: 'reading-price',
        title: 'Reading price',
        level: 'beginner',
        summary: 'Charts, candles and the shape of a trend.',
        topics: topics(
          'Chart types',
          'Candlestick basics',
          'Price action',
          'Market structure basics',
          'Higher highs and higher lows',
          'Trend identification',
          'Support and resistance levels',
          'Supply and demand',
        ),
      },
      {
        id: 'patterns-and-volume',
        title: 'Patterns and volume',
        level: 'intermediate',
        summary: 'Lines, breakouts and what volume confirms.',
        topics: topics(
          'Trendlines and channels',
          'Breakouts and retests',
          'Reversals',
          'Gaps',
          'Reading volume',
          'Volume profile basics',
          'Market profile basics',
        ),
      },
      {
        id: 'indicators',
        title: 'Indicators as supporting tools',
        level: 'intermediate',
        summary: 'What each indicator measures, and where it misleads.',
        topics: topics(
          'Moving averages explained',
          'EMA and SMA',
          'VWAP explained',
          'Fibonacci retracements',
          'RSI and MACD',
          'Volatility indicators',
        ),
      },
      {
        id: 'putting-it-together',
        title: 'Putting it together',
        level: 'advanced',
        summary: 'Context across timeframes and sessions.',
        topics: topics('Multi-timeframe analysis', 'Trading session analysis'),
      },
    ],
  },

  strategies: {
    section: 'strategies',
    intro:
      'A strategy is a written set of conditions for entry, exit and size. These lessons describe common approaches as rule sets you can test, not as recommendations. Options strategies are covered in depth in the Options Trading Academy.',
    tracks: [
      {
        id: 'building-blocks',
        title: 'Building blocks',
        level: 'beginner',
        summary: 'What a strategy is and how to write one down.',
        topics: topics(
          'What makes a trading strategy',
          'Writing a trading plan',
          'Entry, exit and invalidation rules',
          'Choosing a timeframe',
        ),
      },
      {
        id: 'core-approaches',
        title: 'Core approaches',
        level: 'intermediate',
        summary: 'The families most strategies belong to.',
        topics: topics(
          'Trend following',
          'Breakout trading',
          'Pullback trading',
          'Mean reversion',
          'Range trading',
          'Momentum trading',
          'Opening range breakouts',
          'VWAP strategies',
          'Gap strategies',
        ),
      },
      {
        id: 'testing',
        title: 'Testing and evaluation',
        level: 'advanced',
        summary: 'How to tell an edge from luck.',
        topics: topics(
          'Backtesting basics',
          'Forward testing and paper trading',
          'Strategy performance metrics',
          'Overfitting and curve fitting',
        ),
      },
    ],
  },

  'risk-management': {
    section: 'risk-management',
    intro:
      'Risk management decides whether a trader survives long enough for skill to matter. These lessons turn it into arithmetic: how much to risk, where the stop goes, what a losing streak does to an account, and how leverage changes all three.',
    tracks: [
      {
        id: 'per-trade',
        title: 'Risk on every trade',
        level: 'beginner',
        summary: 'Sizing, stops and reward against risk.',
        topics: topics(
          'Risk per trade',
          'Position sizing',
          'Stop-loss placement',
          'Risk-reward ratio',
          'Leverage and margin risk',
        ),
      },
      {
        id: 'account-level',
        title: 'Risk across the account',
        level: 'intermediate',
        summary: 'Streaks, drawdowns and correlated positions.',
        topics: topics(
          'Expectancy',
          'Win rate and payoff',
          'Drawdowns and recovery',
          'Daily loss limits',
          'Correlation risk',
          'Portfolio heat',
        ),
      },
      {
        id: 'beyond-the-stop',
        title: 'Risk beyond the stop',
        level: 'advanced',
        summary: 'Gaps, slippage and events a stop cannot catch.',
        topics: topics(
          'Gap and overnight risk',
          'Slippage and liquidity risk',
          'Event risk',
          'Tail risk',
          'Risk of ruin',
        ),
      },
    ],
  },

  psychology: {
    section: 'psychology',
    intro:
      'Most trading mistakes are known in advance and made anyway. These lessons name the patterns, explain why they happen and give practical routines for catching them before they cost money.',
    tracks: [
      {
        id: 'emotions',
        title: 'Emotions and decisions',
        level: 'beginner',
        summary: 'Fear, greed and the trades they produce.',
        topics: topics(
          'Trading discipline',
          'Emotional decision-making',
          'Fear and greed',
          'FOMO',
          'Revenge trading',
          'Overtrading',
          'Impatience',
        ),
      },
      {
        id: 'biases',
        title: 'Biases',
        level: 'intermediate',
        summary: 'The thinking errors that feel like analysis.',
        topics: topics('Confirmation bias', 'Loss aversion', 'Recency bias', 'Overconfidence'),
      },
      {
        id: 'routines',
        title: 'Routines and review',
        level: 'intermediate',
        summary: 'Habits that make good decisions repeatable.',
        topics: topics(
          'Risk tolerance',
          'Pre-market routines',
          'Keeping a trading journal',
          'Handling losing streaks',
          'Process over outcome',
        ),
      },
    ],
  },
};
