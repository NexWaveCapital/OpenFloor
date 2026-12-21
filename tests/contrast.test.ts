import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * WCAG AA contrast for the colour tokens, in light and dark mode. Reads the light-dark() pairs
 * straight from tokens.css, so a palette change that breaks a pair fails here before it ships.
 * Text needs 4.5:1; focus rings, chart marks and button edges need 3:1.
 */
const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');

type Mode = 'light' | 'dark';
const tokens: Record<Mode, Record<string, string>> = { light: {}, dark: {} };
for (const [, name, light, dark] of css.matchAll(/--([a-z0-9-]+):\s*light-dark\((#[0-9a-f]{6}),\s*(#[0-9a-f]{6})\)/gi)) {
  tokens.light[name!] = light!;
  tokens.dark[name!] = dark!;
}
for (const [, name, value] of css.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-f]{6});/gi)) {
  tokens.light[name!] ??= value!;
  tokens.dark[name!] ??= value!;
}

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const channel = (c: number) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex: string) => {
  const [r, g, b] = rgb(hex).map(channel) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
/** A colour drawn at partial opacity over a solid background. */
const over = (fg: string, bg: string, alpha: number) =>
  '#' + rgb(fg).map((c, i) => Math.round(c * alpha + rgb(bg)[i]! * (1 - alpha)).toString(16).padStart(2, '0')).join('');

const pairs = (t: Record<string, string>): [string, string, string, number][] => {
  const list: [string, string, string, number][] = [];
  const text = (label: string, fg: string, bg: string) => list.push([label, fg, bg, 4.5]);
  const mark = (label: string, fg: string, bg: string) => list.push([label, fg, bg, 3]);
  for (const fg of ['ink', 'ink-muted', 'ink-subtle'])
    for (const bg of ['bg', 'bg-subtle', 'surface', 'surface-2']) text(`${fg} on ${bg}`, t[fg]!, t[bg]!);
  for (const bg of ['bg', 'bg-subtle', 'surface', 'brand-soft']) text(`links on ${bg}`, t.brand!, t[bg]!);
  text('primary button', t['on-brand']!, t.brand!);
  text('primary button hover', t['on-brand']!, t['brand-strong']!);
  text('accent button', t['on-accent']!, t.accent!);
  text('white on hero band', '#ffffff', t['brand-band']!);
  text('85% white on hero band', over('#ffffff', t['brand-band']!, 0.85), t['brand-band']!);
  for (const m of ['stocks', 'options', 'futures']) {
    text(`${m} on surface`, t[m]!, t.surface!);
    text(`${m} on bg-subtle`, t[m]!, t['bg-subtle']!);
    text(`${m} on its tint`, t[m]!, t[`${m}-soft`]!);
  }
  for (const m of ['gain', 'loss']) {
    text(`${m} on surface`, t[m]!, t.surface!);
    text(`${m} on its tint`, t[m]!, t[`${m}-soft`]!);
  }
  text('warning text', t['warn-ink']!, t['warn-soft']!);
  mark('focus ring on bg', t.focus!, t.bg!);
  mark('focus ring on surface', t.focus!, t.surface!);
  mark('accent chart marks on surface', t.accent!, t.surface!);
  mark('accent button edge on hero band', t.accent!, t['brand-band']!);
  return list;
};

describe('colour token contrast (WCAG AA)', () => {
  for (const mode of ['light', 'dark'] as const) {
    it(`passes every pair in ${mode} mode`, () => {
      const failures = pairs(tokens[mode])
        .map(([label, fg, bg, min]) => ({ label, value: ratio(fg, bg), min }))
        .filter((p) => !(p.value >= p.min))
        .map((p) => `${p.label}: ${p.value.toFixed(2)}:1, needs ${p.min}:1`);
      expect(failures).toEqual([]);
    });
  }

  it('reads every token the checks need', () => {
    for (const mode of ['light', 'dark'] as const)
      for (const name of ['bg', 'surface', 'ink', 'brand', 'brand-band', 'on-brand', 'accent', 'on-accent', 'focus'])
        expect(tokens[mode][name], `${mode} ${name}`).toMatch(/^#[0-9a-f]{6}$/i);
  });
});
