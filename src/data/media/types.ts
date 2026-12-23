import type { Level } from '../../config/site';
import type { CurriculumSectionId } from '../sections';

/** Organizations whose videos and audio may be listed. Add one only after reading its terms of use. */
export type PublisherId = 'fed-education' | 'chicago-fed' | 'bank-of-england' | 'finra' | 'oic' | 'cme' | 'yale' | 'mit' | 'openfloor';

export interface Publisher {
  id: PublisherId;
  name: string;
  /** What kind of body it is, for the credit line. */
  kind: string;
  href: string;
  /** Hosts its official pages live on. An item's page must be on one of them. */
  hosts: string[];
  /** Why it publishes this, including any interest a learner should know about. */
  about: string;
  /** Set only when the publisher states an open license. Embedding needs no license; copying would. */
  license?: { label: string; url: string };
}

/**
 * How an item plays. Embeds use the publisher's own player, taken from the embed on its official page.
 * `page` means the publisher has no player for other sites, so the item opens on the publisher's page.
 * `file` is only for videos we made ourselves (explainers.ts).
 */
export type MediaPlayer =
  | { type: 'youtube'; id: string }
  | { type: 'libsyn'; id: string }
  | { type: 'simplecast'; id: string }
  | { type: 'page' }
  | { type: 'file'; src: string; poster: string };

/**
 * What the item was checked against before it was listed:
 *   transcript  the publisher's full transcript
 *   lesson      the written lesson the publisher prints beside the video
 *   outline     the publisher's description and chapter list only, because it publishes no transcript
 *   own         made by us; tests/explainers.test.ts recalculates its figures
 */
export type MediaCheck = 'transcript' | 'lesson' | 'outline' | 'own';

export interface MediaItem {
  /** Page address: /media/<id>/ */
  id: string;
  /** Title as published. */
  title: string;
  kind: 'video' | 'audio';
  publisher: PublisherId;
  /** Course or show it belongs to. */
  series?: string;
  presenter?: string;
  /** The official page the item was found on. Only our own videos have none. */
  page?: string;
  player: MediaPlayer;
  /** Running time in minutes, rounded. Left out when it has not been confirmed. */
  minutes?: number;
  /** Year recorded or published, when the publisher gives it. */
  year?: number;
  level: Level;
  /** Lessons it supports, as "section/slug". The first decides where it is listed. */
  lessons: [string, ...string[]];
  /** Our own summary: what it covers and why it is worth the time. */
  summary: string;
  /** What to listen for, in our own words. */
  points: string[];
  /** Anything out of date, simplified or one-sided that a learner should know first. */
  note?: string;
  checked: MediaCheck;
  /** Start times worth jumping to, as "m:ss" or "h:mm:ss". Labels are ours. */
  chapters?: [string, string][];
}

export type MediaSection = CurriculumSectionId;
