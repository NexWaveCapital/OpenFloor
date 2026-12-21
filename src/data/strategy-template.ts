/**
 * The twelve points every options strategy lesson must cover, from the project brief, as the
 * exact `##` headings a strategy lesson uses, in order. tests/lessons.test.ts enforces them and
 * `npm run new-lesson` writes them into new strategy drafts.
 */
export const STRATEGY_HEADINGS = [
  'Market outlook',
  'Construction',
  'Maximum profit',
  'Maximum loss',
  'Breakeven',
  'Risk profile',
  'Greeks exposure',
  'Volatility sensitivity',
  'Time decay',
  'Expiration scenarios',
  'Early assignment',
  'Worked example',
] as const;
