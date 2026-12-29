/** Reads a typed answer to a practice exercise and compares it with the right result and the known mistakes. */

export interface KnownResult {
  value: number;
  tolerance: number;
  note: string;
}

/**
 * The number in a typed answer, or null. Accepts currency, percent and R signs, either minus sign,
 * thousands separators, and a comma as the decimal mark.
 */
export function parseAnswer(text: string): number | null {
  let t = text.trim().replace(/[\u2212\u2013]/g, '-').replace(/[$%\s\u00a0\u202f]/g, '').replace(/r$/i, '');
  const commas = /^[+-]?\d{1,3}(,\d{3})+(\.\d*)?$/;
  if (commas.test(t)) t = t.replace(/,/g, '');
  else if (/^[+-]?\d*,\d+$/.test(t)) t = t.replace(',', '.');
  return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(t) ? Number(t) : null;
}

/** The closest known result within its tolerance: 'right', a mistake, or null when nothing matches. */
export function judge(value: number, right: KnownResult, mistakes: KnownResult[]): { right: boolean; note: string } | null {
  const close = [right, ...mistakes]
    .map((k) => ({ k, off: Math.abs(value - k.value) }))
    .filter(({ k, off }) => off <= k.tolerance)
    .sort((a, b) => a.off - b.off)[0];
  return close ? { right: close.k === right, note: close.k.note } : null;
}
