/**
 * Site-wide settings. The brand name lives here only, so a rename is a one-line change.
 */
export const site = {
  name: 'OpenFloor Academy',
  shortName: 'OpenFloor',
  tagline: 'Learn trading. Completely free.',
  description:
    'A free, independent trading university for stocks, options and futures. Structured lessons from first principles to advanced market structure, with interactive tools. No sign-up, no paywalls, no signals.',
  /** Legal entity that publishes the site. */
  operator: 'NexWave Capital LLC',
  repoUrl: 'https://github.com/NexWaveCapital/MasterWebsite',
  startYear: 2026,
  /**
   * License for the original lesson content. Kept as "all rights reserved" until the
   * owner chooses an open license (see docs/ASSESSMENT.md). Opening it later is easy;
   * closing an open license later is not.
   */
  contentLicense: {
    label: 'All rights reserved',
    note: 'An open content license is under review.',
    url: null as string | null,
  },
  locale: 'en-US',
} as const;

export type Level = 'beginner' | 'intermediate' | 'advanced';

export const levelLabels: Record<Level, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};
