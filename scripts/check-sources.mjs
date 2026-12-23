#!/usr/bin/env node
/**
 * Checks that the external sources cited by lessons still resolve: every `url:` in lesson
 * front matter and every external Markdown link in lesson bodies. Also checks the video and
 * podcast library: each item's official page, and that each YouTube video still exists and still
 * allows other sites to play it. Run monthly by .github/workflows/source-links.yml, or by hand
 * with `npm run check:sources`.
 *
 * Results:
 *   broken      404, 410 or a host that no longer exists, or a video that was removed or can no
 *               longer be embedded. The job fails; fix or replace the source.
 *   unverified  401, 403, 429, 5xx, timeouts. Some regulator and exchange sites refuse automated
 *               requests, so these are listed for a manual check but do not fail the job.
 */
import { readdir, readFile, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lessonsDir = path.join(root, 'src/content/lessons');
const TIMEOUT_MS = 20_000;
const CONCURRENCY = 4;
const HEADERS = {
  'user-agent': 'Mozilla/5.0 (compatible; source-link-check/1.0)',
  accept: 'text/html,application/xhtml+xml,application/pdf;q=0.9,*/*;q=0.8',
};

/** url -> lesson ids that cite it */
const citations = new Map();
const add = (url, id) => {
  if (!citations.has(url)) citations.set(url, new Set());
  citations.get(url).add(id);
};

for (const section of await readdir(lessonsDir)) {
  for (const name of await readdir(path.join(lessonsDir, section))) {
    if (!/\.mdx?$/.test(name)) continue;
    const id = `${section}/${name.replace(/\.mdx?$/, '')}`;
    const text = await readFile(path.join(lessonsDir, section, name), 'utf8');
    if (/^draft:\s*true\s*$/m.test(text.split('\n---')[0] ?? '')) continue;
    const urls = [
      ...[...text.matchAll(/^\s+url:\s*(https?:\/\/\S+)\s*$/gm)].map((m) => m[1]),
      ...[...text.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]),
    ];
    for (const url of urls) add(url, id);
  }
}

// The library's data files are plain TypeScript with type-only imports, which Node runs as they are.
const OEMBED = 'https://www.youtube.com/oembed?format=json&url=';
const { coreMedia } = await import('../src/data/media/core.ts');
const { derivativesMedia } = await import('../src/data/media/derivatives.ts');
const { shows } = await import('../src/data/media/shows.ts');
for (const item of [...coreMedia, ...derivativesMedia]) {
  add(item.page, `media/${item.id}`);
  if (item.player.type === 'youtube') {
    add(`${OEMBED}${encodeURIComponent(`https://www.youtube.com/watch?v=${item.player.id}`)}`, `media/${item.id}`);
  }
}
for (const show of shows) add(show.href, 'media');

async function request(url, method) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { method, headers: HEADERS, redirect: 'follow', signal: controller.signal });
    await res.body?.cancel();
    return { status: res.status };
  } catch (err) {
    const code = err?.cause?.code || err?.cause?.message || err?.name || 'ERROR';
    return { status: 0, error: String(code) };
  } finally {
    clearTimeout(timer);
  }
}

async function check(url) {
  let result = await request(url, 'HEAD');
  // Many servers mishandle HEAD; confirm anything that is not a clean success with GET.
  if (result.status < 200 || result.status >= 400) result = await request(url, 'GET');
  if (result.status === 0 || result.status >= 500) {
    await new Promise((r) => setTimeout(r, 3000));
    result = await request(url, 'GET');
  }
  const { status, error } = result;
  if (status >= 200 && status < 400) return { url, state: 'ok', detail: String(status) };
  // YouTube's oEmbed service answers 400 or 404 for a missing video and 401 or 403 for one that
  // is private or may not be embedded. Either way the player on our page would show an error.
  if (url.startsWith(OEMBED) && [400, 401, 403].includes(status)) {
    return { url, state: 'broken', detail: `${status}, video removed or not embeddable` };
  }
  if (status === 404 || status === 410) return { url, state: 'broken', detail: String(status) };
  if (error === 'ENOTFOUND') return { url, state: 'broken', detail: 'host not found' };
  return { url, state: 'unverified', detail: error ?? String(status) };
}

const urls = [...citations.keys()].sort();
const results = [];
let next = 0;
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (next < urls.length) {
      const url = urls[next++];
      results.push(await check(url));
    }
  }),
);
results.sort((a, b) => a.url.localeCompare(b.url));

const broken = results.filter((r) => r.state === 'broken');
const unverified = results.filter((r) => r.state === 'unverified');
const cite = (url) => [...citations.get(url)].join(', ');

console.log(`Checked ${results.length} source URLs cited by lessons and the media library.`);
for (const r of broken) console.log(`✗ broken (${r.detail}) ${r.url}\n    cited by ${cite(r.url)}`);
for (const r of unverified) console.log(`? unverified (${r.detail}) ${r.url}\n    cited by ${cite(r.url)}`);
if (!broken.length) console.log(`✓ No broken sources. ${unverified.length} could not be verified automatically.`);

if (process.env.GITHUB_STEP_SUMMARY) {
  const rows = (list) => list.map((r) => `| ${r.detail} | ${r.url} | ${cite(r.url)} |`).join('\n');
  const summary = [
    `## Lesson and media sources: ${results.length} checked`,
    '',
    `- Broken: **${broken.length}**`,
    `- Could not be verified automatically (check by hand): **${unverified.length}**`,
    '',
    broken.length ? `### Broken\n\n| Result | URL | Cited by |\n| --- | --- | --- |\n${rows(broken)}\n` : '',
    unverified.length ? `### Check by hand\n\n| Result | URL | Cited by |\n| --- | --- | --- |\n${rows(unverified)}\n` : '',
  ].join('\n');
  await appendFile(process.env.GITHUB_STEP_SUMMARY, summary);
}

process.exit(broken.length ? 1 : 0);
