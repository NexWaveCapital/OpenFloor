import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const read = (dir: string): { file: string; text: string }[] =>
  readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .filter((f) => /\.(astro|ts|mdx)$/.test(f))
    .map((f) => ({ file: path.join(dir, f), text: readFileSync(path.join(dir, f), 'utf8') }));

describe('tools speak to screen readers', () => {
  const tools = read('src/pages/tools').filter((t) => t.text.includes('data-error'));

  it('finds the calculators', () => expect(tools.length).toBeGreaterThanOrEqual(7));

  it.each(tools)('$file points a wrong field at its message and reads out results', ({ text }) => {
    expect(text).toContain('markInvalid(');
    expect(text).not.toMatch(/setAttribute\('aria-invalid'/);
    expect(text).toContain('data-announce');
  });
});

describe('wording', () => {
  it('calls the site an academy: "university" is a legally protected description', () => {
    const wrong = read('src').filter((f) => /trading university/i.test(f.text));
    expect(wrong.map((f) => f.file)).toEqual([]);
  });
});
