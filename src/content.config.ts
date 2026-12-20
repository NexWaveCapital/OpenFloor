import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { curriculumSectionIds } from './data/sections';

/**
 * Lessons live at src/content/lessons/<section>/<topic-slug>.mdx. The file path must match
 * a topic in src/data/curriculum.ts; the build fails if it does not (see src/lib/content.ts).
 */
const lessons = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(220),
    section: z.enum(curriculumSectionIds),
    level: z.enum(['beginner', 'intermediate', 'advanced']),
    minutes: z.number().int().positive(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** What the reader will be able to do afterwards. */
    objectives: z.array(z.string()).min(1),
    /** Glossary term ids (see src/data/glossary.ts). */
    keyTerms: z.array(z.string()).default([]),
    /** Lesson ids such as "foundations/bid-ask-spread-and-liquidity". */
    related: z.array(z.string()).default([]),
    /** Tool page paths such as "/tools/position-size-calculator/". */
    tools: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    /** Public references the lesson relies on; facts only, never copied text. */
    sources: z
      .array(z.object({ title: z.string(), publisher: z.string(), url: z.url() }))
      .default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { lessons };
