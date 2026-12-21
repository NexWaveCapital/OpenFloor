#!/usr/bin/env node
/**
 * Creates a draft lesson for a topic in the syllabus, with the front matter and section
 * outline every lesson uses. The topic must already exist in src/data/curriculum.ts.
 *
 * Usage: npm run new-lesson -- <section> "<topic title or slug>"
 * Example: npm run new-lesson -- options "Delta"
 *
 * The file is created with `draft: true`, so it is not published until you remove that line.
 * Read docs/LESSON_QUALITY.md before publishing.
 */
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { curricula, slugify } = await import(path.join(root, 'src/data/curriculum.ts'));
const { STRATEGY_HEADINGS } = await import(path.join(root, 'src/data/strategy-template.ts'));

const [section, query] = process.argv.slice(2);
const sections = Object.keys(curricula);

function fail(message) {
  console.error(`✗ ${message}`);
  process.exit(1);
}

if (!section || !query) {
  fail(`Usage: npm run new-lesson -- <section> "<topic title or slug>"\n  Sections: ${sections.join(', ')}`);
}
const curriculum = curricula[section];
if (!curriculum) fail(`Unknown section "${section}". Sections: ${sections.join(', ')}`);

const wanted = slugify(query);
let match;
for (const track of curriculum.tracks) {
  const topic = track.topics.find((t) => t.slug === wanted || slugify(t.title) === wanted);
  if (topic) {
    match = { topic, track };
    break;
  }
}
if (!match) {
  const all = curriculum.tracks.flatMap((t) => t.topics.map((x) => `  ${x.slug}  (${x.title})`));
  fail(`No topic "${query}" in ${section}. Topics:\n${all.join('\n')}`);
}

const { topic, track } = match;
const file = path.join(root, 'src/content/lessons', section, `${topic.slug}.mdx`);
if (existsSync(file)) fail(`${path.relative(root, file)} already exists.`);

const today = new Date().toISOString().slice(0, 10);
const yamlString = (s) => (/[:#'"]/.test(s) ? `"${s.replace(/"/g, '\\"')}"` : s);

const isStrategy = section === 'options' && track.id === 'strategies';

const genericBody = `Open with two or three sentences on why this topic matters to a trader.

## First idea

Explain one idea at a time, in plain language.

<Example title="A worked example (hypothetical figures)">
  Show the arithmetic step by step and label invented numbers as hypothetical.
</Example>

## Key takeaways

- One line per idea the reader should remember.
`;

// Strategy lessons must cover the twelve points of the project brief, in this order.
const strategyBody = `Open with two or three sentences: what the strategy is and when traders use it.

<StrategySummary
  id="${topic.slug}"
  title="${topic.title}: profit and loss at expiration"
  legs={[{ kind: 'call', side: 'long', strike: 100, premium: 2.5, quantity: 1 }]}
  greeks={{ spot: 100, days: 30, vol: 0.25, rate: 0.04 }}
  caption="State the result in words: maximum profit, maximum loss and breakeven."
/>

${STRATEGY_HEADINGS.map((h) => `## ${h}\n\nWrite this section.\n`).join('\n')}
## Key takeaways

- One line per idea the reader should remember.
`;

const template = `---
title: ${yamlString(topic.title)}
description: One or two sentences, at most 220 characters, saying what the reader will learn.
section: ${section}
level: ${track.level}
minutes: 8
published: ${today}
draft: true
objectives:
  - Write each objective as something the reader can do afterwards.
keyTerms: []
related: []
tools: []
sources:
  - title: Title of a regulator, exchange or other primary source
    publisher: Publisher
    url: https://example.org/replace-this-source
---

${isStrategy ? strategyBody : genericBody}`;

await mkdir(path.dirname(file), { recursive: true });
await writeFile(file, template);
console.log(`✓ Created ${path.relative(root, file)} (${track.title}, ${track.level}) as a draft.`);
console.log('  Fill it in, check it against docs/LESSON_QUALITY.md, then remove "draft: true".');
