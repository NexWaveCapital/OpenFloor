import type { IconName } from '../components/ui/icons';
import { sections } from './sections';
import { tools } from './tools';

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  icon?: IconName;
}

export interface NavColumn {
  title: string;
  links: NavLink[];
}

export interface NavGroup {
  id: string;
  label: string;
  tone: 'stocks' | 'options' | 'futures' | 'brand';
  /** Sections whose pages mark this group as current. */
  sections: string[];
  overview: { title: string; text: string; href: string; cta: string; icon: IconName };
  columns: NavColumn[];
}

const s = sections;

/**
 * The primary navigation. Every one of the 14 primary destinations is reachable from here
 * in at most two clicks. Every href must resolve; `npm run check:links` enforces it.
 */
export const primaryNav: NavGroup[] = [
  {
    id: 'stocks',
    label: 'Stocks',
    tone: 'stocks',
    sections: ['stocks'],
    overview: { title: s.stocks.title, text: s.stocks.summary, href: s.stocks.href, cta: 'Stock Trading Academy', icon: 'stocks' },
    columns: [
      {
        title: 'Learn by level',
        links: [
          { label: 'Beginner', href: '/stocks/#beginner', description: 'Shares, exchanges, funds and orders' },
          { label: 'Intermediate', href: '/stocks/#intermediate', description: 'Fundamentals and chart reading' },
          { label: 'Advanced', href: '/stocks/#advanced', description: 'Breadth, portfolios and systems' },
        ],
      },
      {
        title: 'Start here',
        links: [
          { label: 'What is a stock?', href: '/stocks/what-is-a-stock/' },
          { label: 'Bid, ask, spread and liquidity', href: '/foundations/bid-ask-spread-and-liquidity/' },
          { label: 'Market, limit and stop orders', href: '/foundations/market-limit-and-stop-orders/' },
          { label: 'Position size calculator', href: '/tools/position-size-calculator/' },
        ],
      },
    ],
  },
  {
    id: 'options',
    label: 'Options',
    tone: 'options',
    sections: ['options'],
    overview: { title: s.options.title, text: s.options.summary, href: s.options.href, cta: 'Options Trading Academy', icon: 'options' },
    columns: [
      {
        title: 'Learn by level',
        links: [
          { label: 'Beginner', href: '/options/#beginner', description: 'Calls, puts, strikes and chains' },
          { label: 'Intermediate', href: '/options/#intermediate', description: 'Greeks, volatility and pricing' },
          { label: 'Strategies', href: '/options/#strategies', description: 'Nineteen strategies, twelve points each' },
          { label: 'Advanced', href: '/options/#advanced', description: 'Skew, portfolio Greeks, positioning' },
        ],
      },
      {
        title: 'Start here',
        links: [
          { label: 'What are options?', href: '/options/what-are-options/' },
          { label: 'Option payoff calculator', href: '/tools/option-payoff-calculator/' },
        ],
      },
    ],
  },
  {
    id: 'futures',
    label: 'Futures',
    tone: 'futures',
    sections: ['futures'],
    overview: { title: s.futures.title, text: s.futures.summary, href: s.futures.href, cta: 'Futures Trading Academy', icon: 'futures' },
    columns: [
      {
        title: 'Learn by level',
        links: [
          { label: 'Beginner', href: '/futures/#beginner', description: 'Contracts, ticks, margin, settlement' },
          { label: 'Futures instruments', href: '/futures/#instruments', description: 'Index, rates, FX, energy, metals' },
          { label: 'Intermediate', href: '/futures/#intermediate', description: 'DOM, volume profile, the session' },
          { label: 'Advanced', href: '/futures/#advanced', description: 'Order flow and auction theory' },
        ],
      },
      {
        title: 'Start here',
        links: [
          { label: 'What are futures?', href: '/futures/what-are-futures/' },
          { label: 'Contract math at a glance', href: '/futures/#contract-math' },
          { label: 'Futures contract calculator', href: '/tools/futures-contract-calculator/' },
        ],
      },
    ],
  },
  {
    id: 'skills',
    label: 'Core skills',
    tone: 'brand',
    sections: ['foundations', 'technical-analysis', 'strategies', 'risk-management', 'psychology'],
    overview: {
      title: 'Core skills',
      text: 'The cross-market skills every trader needs, whatever they trade.',
      href: s.foundations.href,
      cta: 'Start with Market Foundations',
      icon: 'foundations',
    },
    columns: [
      {
        title: 'Every market',
        links: (['foundations', 'technical-analysis', 'strategies', 'risk-management', 'psychology'] as const).map((id) => ({
          label: s[id].title,
          href: s[id].href,
          description: s[id].summary,
          icon: s[id].icon,
        })),
      },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    tone: 'brand',
    sections: ['tools'],
    overview: { title: s.tools.title, text: s.tools.summary, href: s.tools.href, cta: 'All trading tools', icon: 'tools' },
    columns: [
      {
        title: 'Calculators',
        links: tools.map((t) => ({ label: t.title, href: t.href, description: t.summary, icon: t.icon })),
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    tone: 'brand',
    sections: ['learn', 'media', 'glossary', 'about'],
    overview: { title: s.learn.title, text: s.learn.summary, href: s.learn.href, cta: 'Open the Learning Center', icon: 'cap' },
    columns: [
      {
        title: 'Learn and look up',
        links: (['learn', 'media', 'glossary', 'about'] as const).map((id) => ({
          label: s[id].title,
          href: s[id].href,
          description: s[id].summary,
          icon: s[id].icon,
        })),
      },
    ],
  },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: 'Markets',
    links: [s.stocks, s.options, s.futures].map((x) => ({ label: x.title, href: x.href })),
  },
  {
    title: 'Core skills',
    links: [s.foundations, s['technical-analysis'], s.strategies, s['risk-management'], s.psychology].map((x) => ({
      label: x.title,
      href: x.href,
    })),
  },
  {
    title: 'Resources',
    links: [s.learn, s.tools, s.media, s.glossary].map((x) => ({ label: x.title, href: x.href })),
  },
  {
    title: 'The academy',
    links: [
      { label: 'About', href: '/about/' },
      { label: 'Contact', href: '/about/#contact' },
      { label: 'Educational disclaimer', href: '/disclaimer/' },
      { label: 'Terms of use', href: '/terms/' },
      { label: 'Privacy', href: '/privacy/' },
      { label: 'Accessibility', href: '/accessibility/' },
      { label: 'Sources and licensing', href: '/licensing/' },
    ],
  },
];
