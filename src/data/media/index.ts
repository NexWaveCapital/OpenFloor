import { sections, type CurriculumSectionId } from '../sections';
import { coreMedia } from './core';
import { derivativesMedia } from './derivatives';
import { explainers } from './explainers';
import { publishers } from './publishers';
import type { MediaCheck, MediaItem, MediaPlayer } from './types';

export { publishers } from './publishers';
export type { MediaCheck, MediaItem, MediaPlayer, Publisher, PublisherId } from './types';

/** The date every item was last checked against its official page. */
export const mediaChecked = new Date('2026-12-23');

/** Subjects in the order the library lists them: the basics first, then each market, then the skills. */
export const mediaSections: CurriculumSectionId[] = [
  'foundations',
  'stocks',
  'options',
  'futures',
  'technical-analysis',
  'strategies',
  'risk-management',
  'psychology',
];

/** Our own explainers come first within their level, because they are the shortest way in. */
export const media: MediaItem[] = [...explainers, ...coreMedia, ...derivativesMedia];

const byId = new Map(media.map((m) => [m.id, m]));

export function mediaById(id: string): MediaItem {
  const item = byId.get(id);
  if (!item) throw new Error(`Unknown media item "${id}".`);
  return item;
}

export const mediaHref = (item: MediaItem) => `/media/${item.id}/`;

/** The subject an item is listed under: the section of its first lesson. */
export const mediaSection = (item: MediaItem) => item.lessons[0].split('/')[0] as CurriculumSectionId;

const levelRank = { beginner: 0, intermediate: 1, advanced: 2 };

/** Library order: subject, then level, then the order in the data files. */
export const mediaInOrder: MediaItem[] = mediaSections.flatMap((section) =>
  media.filter((m) => mediaSection(m) === section).sort((a, b) => levelRank[a.level] - levelRank[b.level]),
);

/** Items that support a lesson. Those listed under that lesson first, then those that also touch on it. */
export function mediaForLesson(lessonId: string): MediaItem[] {
  return mediaInOrder
    .filter((m) => m.lessons.includes(lessonId))
    .sort((a, b) => a.lessons.indexOf(lessonId) - b.lessons.indexOf(lessonId));
}

export const kindLabel = { video: 'Video', audio: 'Audio' } as const;

/** Where an item plays, in words. */
export function playsAt(item: MediaItem): string {
  switch (item.player.type) {
    case 'youtube':
      return 'YouTube';
    case 'libsyn':
      return 'Libsyn';
    case 'simplecast':
      return 'Simplecast';
    case 'page':
    case 'file':
      return publishers[item.publisher].name;
  }
}

/** Address of the publisher's own player. Only requested after the reader presses play. */
export function embedUrl(player: MediaPlayer): string | undefined {
  switch (player.type) {
    case 'youtube':
      return `https://www.youtube-nocookie.com/embed/${player.id}?rel=0`;
    case 'libsyn':
      return `https://html5-player.libsyn.com/embed/episode/id/${player.id}/height/90/theme/custom/thumbnail/no/direction/backward/render-playlist/no/custom-color/16407a/`;
    case 'simplecast':
      return `https://player.simplecast.com/${player.id}?dark=false`;
    case 'page':
    case 'file':
      return undefined;
  }
}

export const checkText: Record<MediaCheck, string> = {
  transcript: 'Checked against the publisher’s full transcript.',
  lesson: 'Checked against the written lesson the publisher prints beside it.',
  outline: 'The publisher gives no transcript, so this was checked against its description and chapter list only.',
  own: 'Automatic tests recalculate every figure in it.',
};

/** "1:09:20" or "5:50" to seconds. */
export function toSeconds(time: string): number {
  return time.split(':').reduce((total, part) => total * 60 + Number(part), 0);
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const rest = minutes % 60;
  return `${Math.floor(minutes / 60)} hr${rest ? ` ${rest} min` : ''}`;
}

export const sectionTitle = (id: CurriculumSectionId) => sections[id].title;
