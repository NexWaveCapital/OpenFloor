import { describe, expect, it } from 'vitest';
import { shouldCount } from '../src/scripts/page-counts';

describe('page counts keep the promises on the privacy page', () => {
  it('counts an ordinary visit', () => {
    expect(shouldCount({ timeZone: 'America/New_York', dnt: null })).toBe(true);
    expect(shouldCount({ timeZone: 'Asia/Kolkata', dnt: 'unspecified', gpc: false })).toBe(true);
    expect(shouldCount({})).toBe(true);
  });

  it('leaves out browsers that ask not to be tracked', () => {
    expect(shouldCount({ timeZone: 'America/New_York', gpc: true })).toBe(false);
    expect(shouldCount({ timeZone: 'America/New_York', dnt: '1' })).toBe(false);
  });

  it.each(['Europe/Berlin', 'Europe/London', 'Atlantic/Canary', 'Atlantic/Reykjavik', 'Asia/Nicosia'])('leaves out %s', (timeZone) => {
    expect(shouldCount({ timeZone })).toBe(false);
  });

  it('does not mistake other Atlantic and Asian zones for Europe', () => {
    expect(shouldCount({ timeZone: 'Atlantic/Bermuda' })).toBe(true);
    expect(shouldCount({ timeZone: 'Asia/Tokyo' })).toBe(true);
  });
});
