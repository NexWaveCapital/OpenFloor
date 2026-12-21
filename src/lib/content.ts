import { getCollection, type CollectionEntry } from 'astro:content';
import { curricula, type Topic, type Track } from '../data/curriculum';
import { sections, type CurriculumSectionId } from '../data/sections';

export type Lesson = CollectionEntry<'lessons'>;

export interface TopicStatus extends Topic {
  section: CurriculumSectionId;
  /** Present only when the lesson is written and published. */
  lesson?: Lesson;
  href?: string;
}

export interface TrackStatus extends Omit<Track, 'topics'> {
  topics: TopicStatus[];
  published: number;
}

let cache: Promise<Lesson[]> | undefined;

/** All published lessons, newest first. Fails the build if a lesson has no syllabus topic. */
export function getLessons(): Promise<Lesson[]> {
  cache ??= (async () => {
    const all = await getCollection('lessons', ({ data }) => !data.draft);
    for (const lesson of all) {
      const [section, slug] = splitId(lesson.id);
      if (section !== lesson.data.section) {
        throw new Error(`Lesson ${lesson.id}: folder "${section}" does not match section "${lesson.data.section}".`);
      }
      const known = curricula[lesson.data.section].tracks.some((t) => t.topics.some((p) => p.slug === slug));
      if (!known) {
        throw new Error(`Lesson ${lesson.id}: no topic with slug "${slug}" in src/data/curriculum.ts.`);
      }
    }
    return all.sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());
  })();
  return cache;
}

export function splitId(id: string): [string, string] {
  const [section = '', slug = ''] = id.split('/');
  return [section, slug];
}

export function lessonHref(lesson: Lesson): string {
  return `/${lesson.id}/`;
}

/** The syllabus for a section, with each topic marked live or in development. */
export async function getTrackStatus(section: CurriculumSectionId): Promise<TrackStatus[]> {
  const lessons = await getLessons();
  const byId = new Map(lessons.map((l) => [l.id, l]));
  return curricula[section].tracks.map((track) => {
    const topics = track.topics.map((topic) => {
      const lesson = byId.get(`${section}/${topic.slug}`);
      return { ...topic, section, lesson, href: lesson ? lessonHref(lesson) : undefined };
    });
    return { ...track, topics, published: topics.filter((t) => t.lesson).length };
  });
}

export function topicCount(section: CurriculumSectionId): number {
  return curricula[section].tracks.reduce((n, t) => n + t.topics.length, 0);
}

export async function getSectionStats(section: CurriculumSectionId) {
  const lessons = await getLessons();
  return {
    topics: topicCount(section),
    published: lessons.filter((l) => l.data.section === section).length,
  };
}

/** Finds a topic anywhere in the syllabus by "section/slug". */
export async function getTopic(ref: string): Promise<TopicStatus> {
  const [section, slug] = splitId(ref) as [CurriculumSectionId, string];
  const curriculum = curricula[section];
  if (!curriculum) throw new Error(`Unknown section in topic reference "${ref}".`);
  const topic = curriculum.tracks.flatMap((t) => t.topics).find((t) => t.slug === slug);
  if (!topic) throw new Error(`Unknown topic reference "${ref}".`);
  const lessons = await getLessons();
  const lesson = lessons.find((l) => l.id === ref);
  return { ...topic, section, lesson, href: lesson ? lessonHref(lesson) : undefined };
}

/** Previous and next live lessons in syllabus order within the same section. */
export async function getNeighbours(lesson: Lesson) {
  const tracks = await getTrackStatus(lesson.data.section);
  const live = tracks.flatMap((t) => t.topics).filter((t) => t.lesson);
  const i = live.findIndex((t) => t.lesson!.id === lesson.id);
  return { prev: live[i - 1], next: live[i + 1] };
}

export function sectionOf(lesson: Lesson) {
  return sections[lesson.data.section];
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

/** The same lessons in the order their topics appear in the syllabus, for reading in sequence. */
export function inSyllabusOrder(lessons: Lesson[]): Lesson[] {
  const rank = new Map<string, number>();
  let n = 0;
  for (const curriculum of Object.values(curricula)) {
    for (const track of curriculum.tracks) for (const topic of track.topics) rank.set(`${curriculum.section}/${topic.slug}`, n++);
  }
  return [...lessons].sort((a, b) => (rank.get(a.id) ?? n) - (rank.get(b.id) ?? n));
}
