/** Checks the self-check questions: they belong to a published lesson and are well formed. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { quizFor, quizzes } from '../src/data/quizzes';

const lessonsDir = path.resolve(__dirname, '../src/content/lessons');
const entries = Object.entries(quizzes).flatMap(([section, bySlug]) => Object.entries(bySlug).map(([slug, items]) => ({ id: `${section}/${slug}`, items })));
const isPublished = (id: string) => {
  const file = path.join(lessonsDir, `${id}.mdx`);
  return existsSync(file) && !/^draft:\s*true\s*$/m.test(readFileSync(file, 'utf8').split('\n---\n')[0]!);
};

describe('quizzes', () => {
  it('belong to published lessons', () => {
    expect(entries.filter((e) => !isPublished(e.id)).map((e) => e.id)).toEqual([]);
  });

  it('cover every lesson of a section once that section has quizzes', () => {
    const missing = Object.entries(quizzes)
      .filter(([section, bySlug]) => Object.keys(bySlug).length && existsSync(path.join(lessonsDir, section)))
      .flatMap(([section, bySlug]) => readdirSync(path.join(lessonsDir, section)).map((f) => f.replace(/\.mdx$/, '')).filter((slug) => !bySlug[slug] && isPublished(`${section}/${slug}`)).map((slug) => `${section}/${slug}`));
    expect(missing).toEqual([]);
  });

  it('have three or more questions with three or four different options and an explanation', () => {
    for (const { id, items } of entries) {
      expect(items.length, id).toBeGreaterThanOrEqual(3);
      for (const item of items) {
        const options = [item.a, ...item.x];
        expect(options.length, `${id}: ${item.q}`).toBeGreaterThanOrEqual(3);
        expect(options.length, `${id}: ${item.q}`).toBeLessThanOrEqual(4);
        expect(new Set(options.map((o) => o.trim().toLowerCase())).size, `${id}: ${item.q}`).toBe(options.length);
        expect(item.q, id).toMatch(/[?:.]$/);
        expect(item.why.length, `${id}: ${item.q}`).toBeGreaterThan(20);
      }
    }
  });

  it('mix the position of the right answer the same way every time', () => {
    const all = entries.flatMap((e) => quizFor(e.id));
    for (const e of entries) expect(quizFor(e.id)).toEqual(quizFor(e.id));
    if (all.length > 100) {
      const first = all.filter((q) => q.answer === 0).length / all.length;
      expect(first).toBeGreaterThan(0.15);
      expect(first).toBeLessThan(0.5);
    }
    entries.forEach((e) => quizFor(e.id).forEach((q, n) => expect(q.options[q.answer]).toBe(quizzes[e.id.split('/')[0] as keyof typeof quizzes][e.id.split('/')[1]!]![n]!.a)));
  });
});
