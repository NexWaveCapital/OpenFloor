/**
 * Page counts with Cloudflare Web Analytics: no cookies, nothing stored on the device, totals only.
 * The build adds a token (ANALYTICS_TOKEN); without one, as in local builds, nothing is loaded.
 * What is counted and what is left out is promised on /privacy/#page-counts. Change both together.
 */
const BEACON = 'https://static.cloudflareinsights.com/beacon.min.js';

export interface Visitor {
  /** Global Privacy Control, a browser setting that asks sites not to share data. */
  gpc?: boolean;
  /** The older "Do Not Track" setting: "1" when it is on. */
  dnt?: string | null;
  /** For example "America/New_York". */
  timeZone?: string;
}

/** European rules may ask for consent even for simple counts, so visitors there are left out. */
const EUROPE = /^(Europe\/|Arctic\/|Atlantic\/(Azores|Canary|Faeroe|Faroe|Jan_Mayen|Madeira|Reykjavik)$|Asia\/(Nicosia|Famagusta)$)/;

export function shouldCount({ gpc, dnt, timeZone = '' }: Visitor): boolean {
  return !gpc && dnt !== '1' && !EUROPE.test(timeZone);
}

export function startPageCounts() {
  const token = document.querySelector<HTMLMetaElement>('meta[name="page-counts"]')?.content;
  if (!token) return;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  const visitor = { gpc: nav.globalPrivacyControl, dnt: nav.doNotTrack, timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone };
  if (!shouldCount(visitor)) return;
  const script = document.createElement('script');
  script.defer = true;
  script.src = BEACON;
  script.dataset.cfBeacon = JSON.stringify({ token });
  document.head.append(script);
}
