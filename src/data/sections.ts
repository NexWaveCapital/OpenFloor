import type { IconName } from '../components/ui/icons';

/** Every top-level area of the academy, in primary-navigation order. */
export const sectionIds = [
  'stocks',
  'options',
  'futures',
  'foundations',
  'technical-analysis',
  'strategies',
  'risk-management',
  'psychology',
  'tools',
  'learn',
  'media',
  'glossary',
  'about',
] as const;

export type SectionId = (typeof sectionIds)[number];

/** Sections that hold lessons (they have a curriculum). */
export const curriculumSectionIds = [
  'stocks',
  'options',
  'futures',
  'foundations',
  'technical-analysis',
  'strategies',
  'risk-management',
  'psychology',
] as const;

export type CurriculumSectionId = (typeof curriculumSectionIds)[number];

export interface Section {
  id: SectionId;
  /** Full name, used for page titles and the primary navigation. */
  title: string;
  /** Short label for tight spaces. */
  short: string;
  href: string;
  icon: IconName;
  /** One-sentence summary used on cards and in menus. */
  summary: string;
  /** CSS colour token for the section's identity colour. */
  tone: 'stocks' | 'options' | 'futures' | 'brand';
}

export const sections: Record<SectionId, Section> = {
  stocks: {
    id: 'stocks',
    title: 'Stock Trading',
    short: 'Stocks',
    href: '/stocks/',
    icon: 'stocks',
    summary: 'How shares work, how to read a company, and how traders time entries and exits.',
    tone: 'stocks',
  },
  options: {
    id: 'options',
    title: 'Options Trading',
    short: 'Options',
    href: '/options/',
    icon: 'options',
    summary: 'Calls, puts, the Greeks, volatility and every major strategy, with payoff diagrams.',
    tone: 'options',
  },
  futures: {
    id: 'futures',
    title: 'Futures Trading',
    short: 'Futures',
    href: '/futures/',
    icon: 'futures',
    summary: 'Contract specs, margin and leverage, then volume profile, order flow and auction theory.',
    tone: 'futures',
  },
  foundations: {
    id: 'foundations',
    title: 'Market Foundations',
    short: 'Foundations',
    href: '/foundations/',
    icon: 'foundations',
    summary: 'What markets are, who trades in them, how orders fill and what moves prices.',
    tone: 'brand',
  },
  'technical-analysis': {
    id: 'technical-analysis',
    title: 'Technical Analysis',
    short: 'Technical Analysis',
    href: '/technical-analysis/',
    icon: 'chart',
    summary: 'Price action and volume first, then indicators as supporting tools.',
    tone: 'brand',
  },
  strategies: {
    id: 'strategies',
    title: 'Trading Strategies',
    short: 'Strategies',
    href: '/strategies/',
    icon: 'target',
    summary: 'Trend, breakout, pullback and mean-reversion approaches, with the rules that define them.',
    tone: 'brand',
  },
  'risk-management': {
    id: 'risk-management',
    title: 'Risk Management',
    short: 'Risk',
    href: '/risk-management/',
    icon: 'shield',
    summary: 'Position sizing, stops, expectancy and how to limit drawdowns.',
    tone: 'brand',
  },
  psychology: {
    id: 'psychology',
    title: 'Trading Psychology',
    short: 'Psychology',
    href: '/psychology/',
    icon: 'mind',
    summary: 'Discipline, common biases and the habits that help you follow a trading plan.',
    tone: 'brand',
  },
  tools: {
    id: 'tools',
    title: 'Trading Tools',
    short: 'Tools',
    href: '/tools/',
    icon: 'tools',
    summary: 'Free calculators that run in your browser, with nothing to install and no sign-up.',
    tone: 'brand',
  },
  learn: {
    id: 'learn',
    title: 'Learning Center',
    short: 'Learning Center',
    href: '/learn/',
    icon: 'cap',
    summary: 'Guided paths for beginner, intermediate and advanced traders, with progress saved on your device.',
    tone: 'brand',
  },
  media: {
    id: 'media',
    title: 'Videos & Podcasts',
    short: 'Videos & Podcasts',
    href: '/media/',
    icon: 'play',
    summary: 'Free video and audio from central banks, universities, regulators and exchanges, each with our notes and a matching lesson.',
    tone: 'brand',
  },
  glossary: {
    id: 'glossary',
    title: 'Glossary',
    short: 'Glossary',
    href: '/glossary/',
    icon: 'book',
    summary: 'Plain-English definitions of the terms used across the academy.',
    tone: 'brand',
  },
  about: {
    id: 'about',
    title: 'About',
    short: 'About',
    href: '/about/',
    icon: 'info',
    summary: 'Why the academy is free, who runs it and the standards every lesson meets.',
    tone: 'brand',
  },
};
