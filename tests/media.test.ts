/** Checks the video and podcast library: complete, credited, tied to published lessons, and safe to embed. */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { embedUrl, formatMinutes, media, mediaForLesson, mediaInOrder, mediaSection, mediaSections, publishers, toSeconds } from '../src/data/media';
import { shows } from '../src/data/media/shows';
import { playerUrl } from '../src/scripts/media-player';

const root = path.resolve(__dirname, '..');
const isPublished = (id: string) => {
  const file = path.join(root, 'src/content/lessons', `${id}.mdx`);
  return existsSync(file) && !/^draft:\s*true\s*$/m.test(readFileSync(file, 'utf8').split('\n---\n')[0]!);
};
const duplicates = (list: string[]) => list.filter((x, i) => list.indexOf(x) !== i);

describe('media library', () => {
  it('has unique addresses, pages and players', () => {
    expect(duplicates(media.map((m) => m.id))).toEqual([]);
    expect(duplicates(media.flatMap((m) => m.page ?? []))).toEqual([]);
    expect(duplicates(media.flatMap((m) => ('id' in m.player ? [m.player.id] : [])))).toEqual([]);
    for (const m of media) expect(m.id, m.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('covers every subject and lists every item once', () => {
    expect(mediaInOrder.length).toBe(media.length);
    for (const s of mediaSections) expect(media.some((m) => mediaSection(m) === s), s).toBe(true);
  });

  it('points only to published lessons', () => {
    const missing = media.flatMap((m) => m.lessons.filter((l) => !isPublished(l)).map((l) => `${m.id}: ${l}`));
    expect(missing).toEqual([]);
    for (const m of media) expect(duplicates([...m.lessons]), m.id).toEqual([]);
  });

  it('links to the official page of a listed publisher', () => {
    for (const m of media) {
      if (m.player.type === 'file') continue;
      const url = new URL(m.page!);
      expect(url.protocol, m.id).toBe('https:');
      expect(publishers[m.publisher].hosts, m.id).toContain(url.hostname);
    }
    for (const s of shows) expect(new URL(s.href).protocol).toBe('https:');
  });

  it('has our own summary and at least two things to listen for', () => {
    for (const m of media) {
      expect(m.summary.length, m.id).toBeGreaterThan(80);
      expect(m.points.length, m.id).toBeGreaterThanOrEqual(2);
      for (const p of m.points) expect(p, m.id).toMatch(/[.?!”]$/);
    }
  });

  it('warns about anything recorded more than ten years ago that quotes rules, rates or prices', () => {
    // Older recordings carry a note unless they teach ideas that do not date.
    const timeless = ['behavioral-finance-and-psychology', 'risk-and-financial-crises'];
    const unmarked = media.filter((m) => m.year && m.year < 2016 && !m.note && !timeless.includes(m.id)).map((m) => m.id);
    expect(unmarked).toEqual([]);
  });

  it('has player ids in the publisher’s format', () => {
    for (const m of media) {
      if (m.player.type === 'youtube') expect(m.player.id, m.id).toMatch(/^[\w-]{11}$/);
    }
  });

  it('plays only YouTube and our own videos here, and opens the rest at the publisher', () => {
    const embedded = new Set(media.filter((m) => embedUrl(m.player)).map((m) => m.player.type));
    expect([...embedded]).toEqual(['youtube']);
    for (const m of media.filter((m) => m.publisher === 'finra' || m.publisher === 'cme')) expect(m.player.type, m.id).toBe('page');
  });

  it('gives the running time of everything that plays on this site', () => {
    expect(media.filter((m) => m.player.type !== 'page' && !m.minutes).map((m) => m.id)).toEqual([]);
  });

  it('embeds only from hosts that the security policy allows', () => {
    const policy = readFileSync(path.join(root, 'public/_headers'), 'utf8');
    const allowed = policy.match(/frame-src ([^;\n]+)/)![1]!.trim().split(/\s+/);
    const used = new Set(media.flatMap((m) => embedUrl(m.player) ?? []).map((u) => new URL(u).origin));
    expect([...used].sort()).toEqual([...allowed].sort());
  });

  it('has chapters in order and inside the running time', () => {
    for (const m of media) {
      const times = (m.chapters ?? []).map(([t]) => toSeconds(t));
      expect([...times].sort((a, b) => a - b), m.id).toEqual(times);
      expect(new Set(times).size, m.id).toBe(times.length);
      // Running times are rounded to the minute, so allow half a minute.
      if (m.minutes && times.length) expect(times.at(-1), m.id).toBeLessThan(m.minutes * 60 + 30);
    }
  });

  it('lists an item first on the lesson it belongs to most', () => {
    const list = mediaForLesson('psychology/loss-aversion');
    expect(list[0]!.id).toBe('behavioral-finance-and-psychology');
    expect(mediaForLesson('no/such-lesson')).toEqual([]);
  });
});

describe('player helpers', () => {
  it('reads times and prints lengths', () => {
    expect(toSeconds('5:50')).toBe(350);
    expect(toSeconds('1:09:20')).toBe(4160);
    expect(formatMinutes(28)).toBe('28 min');
    expect(formatMinutes(60)).toBe('1 hr');
    expect(formatMinutes(81)).toBe('1 hr 21 min');
  });

  it('adds autoplay and a start time for YouTube only', () => {
    const yt = new URL(playerUrl('https://www.youtube-nocookie.com/embed/abcdefghijk?rel=0', 350.4));
    expect(yt.searchParams.get('autoplay')).toBe('1');
    expect(yt.searchParams.get('start')).toBe('350');
    expect(new URL(playerUrl('https://www.youtube-nocookie.com/embed/abcdefghijk?rel=0')).searchParams.has('start')).toBe(false);
    const other = 'https://player.example.com/episode?dark=false';
    expect(playerUrl(other, 90)).toBe(other);
  });
});
