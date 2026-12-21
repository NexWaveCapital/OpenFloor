/**
 * Content checks that the schema and the build do not cover. They encode parts of
 * docs/LESSON_QUALITY.md so that a lesson cannot be published without sources, with
 * placeholder text from the scaffold, or with table markup that fails accessibility checks.
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { glossary } from '../src/data/glossary';

const lessonsDir = path.resolve(__dirname, '../src/content/lessons');

interface LessonFile {
  id: string;
  frontmatter: string;
  body: string;
  draft: boolean;
}

function loadLessons(): LessonFile[] {
  const out: LessonFile[] = [];
  for (const section of readdirSync(lessonsDir)) {
    for (const name of readdirSync(path.join(lessonsDir, section))) {
      if (!/\.mdx?$/.test(name)) continue;
      const text = readFileSync(path.join(lessonsDir, section, name), 'utf8');
      const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
      if (!match) throw new Error(`${section}/${name}: missing front matter`);
      out.push({
        id: `${section}/${name.replace(/\.mdx?$/, '')}`,
        frontmatter: match[1]!,
        body: match[2]!,
        draft: /^draft:\s*true\s*$/m.test(match[1]!),
      });
    }
  }
  return out;
}

const lessons = loadLessons();
const published = lessons.filter((l) => !l.draft);

describe('published lessons', () => {
  it('exist', () => {
    expect(published.length).toBeGreaterThan(0);
  });

  it.each(published.map((l) => [l.id, l]))('%s cites at least one real source', (_id, lesson) => {
    const urls = [...lesson.frontmatter.matchAll(/^\s+url:\s*(\S+)\s*$/gm)].map((m) => m[1]!);
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) {
      expect(url).toMatch(/^https:\/\//);
      expect(url).not.toMatch(/example\.(org|com)/);
    }
  });

  it.each(published.map((l) => [l.id, l]))('%s has no scaffold placeholder text', (_id, lesson) => {
    const text = lesson.frontmatter + lesson.body;
    expect(text).not.toMatch(/replace-this-source|Write each objective as|One or two sentences, at most 220/);
    expect(text).not.toMatch(/\bTODO\b|\bTBD\b|lorem ipsum/i);
  });

  it.each(published.map((l) => [l.id, l]))('%s has no empty table header cells', (_id, lesson) => {
    const lines = lesson.body.split('\n').map((l) => l.trim());
    lines.forEach((line, i) => {
      const next = lines[i + 1] ?? '';
      // A header row is a table row followed by the delimiter row (| --- | --- |).
      if (!line.startsWith('|') || !/^\|(\s*:?-{3,}:?\s*\|)+$/.test(next)) return;
      const cells = line.slice(1, -1).split('|').map((c) => c.trim());
      expect(cells.every((c) => c.length > 0), `${lesson.id}: empty header cell in "${line}"`).toBe(true);
    });
  });

  it.each(published.map((l) => [l.id, l]))('%s uses unique chart ids', (_id, lesson) => {
    const ids = [...lesson.body.matchAll(/<PayoffChart[\s\S]*?\bid="([^"]+)"/g)].map((m) => m[1]);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('glossary', () => {
  it('has unique ids', () => {
    const ids = glossary.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('links only to published lessons', () => {
    const live = new Set(published.map((l) => l.id));
    const broken = glossary.filter((t) => t.lesson && !live.has(t.lesson)).map((t) => `${t.id} → ${t.lesson}`);
    expect(broken).toEqual([]);
  });
});
