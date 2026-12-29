/**
 * Site-wide settings. The brand name lives here only, so a rename is a one-line change.
 */
export const site = {
  name: 'OpenFloor Academy',
  shortName: 'OpenFloor',
  tagline: 'Learn trading. Completely free.',
  description:
    'A free, independent trading academy for stocks, options and futures. Structured lessons from first principles to advanced market structure, with interactive tools. No sign-up, no paywalls, no signals.',
  /** Legal entity that publishes the site. */
  operator: 'NexWave Capital LLC',
  operatorUrl: 'https://www.nexwavecapital.net/',
  /** Shown on the About, legal and accessibility pages. */
  contactEmail: 'support@nexwavecapital.net',
  repoUrl: 'https://github.com/NexWaveCapital/OpenFloor',
  startYear: 2026,
  /**
   * License for the original educational content (lessons, glossary, page text, diagrams).
   * Decided by the owner on 2026-12-21. See LICENSE-CONTENT.md.
   */
  contentLicense: {
    label: 'CC BY-NC-SA 4.0',
    name: 'Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International',
    url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
  },
  /** License for the source code. Decided by the owner on 2026-12-21. See LICENSE. */
  codeLicense: {
    label: 'MIT',
    name: 'MIT License',
    url: 'https://github.com/NexWaveCapital/OpenFloor/blob/develop/LICENSE',
  },
  /**
   * Picture shown with a shared link (Messages, WhatsApp, LinkedIn and others). Drawn by
   * scripts/share-image/render.mjs. Apps cache it, so use a new file name when it changes.
   */
  shareImage: {
    path: '/share/openfloor-academy.png',
    type: 'image/png',
    width: 1200,
    height: 630,
    alt: 'OpenFloor Academy logo above a candlestick chart. Free stock, options and futures lessons.',
  },
  locale: 'en-US',
} as const;

export type Level = 'beginner' | 'intermediate' | 'advanced';

export const levelLabels: Record<Level, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};
