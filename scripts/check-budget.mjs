#!/usr/bin/env node
/**
 * Keeps pages light, so they open fast on slow phones and connections. Adds up what each built page makes a
 * browser download, compressed with gzip, and exits non-zero if one goes over its limit. Videos, downloads and
 * the search index load only when asked for and are not counted.
 * Usage: node scripts/check-budget.mjs dist
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

/** Limits in kilobytes per page. Raise one only on purpose, and say why in the commit. */
const LIMITS = { html: 80, scripts: 20, styles: 15, fonts: 200 };

const root = path.resolve(process.argv[2] ?? 'dist');
const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
const cache = new Map();
/** Text of a built file, its size on the wire, and what it brings with it. */
function load(url) {
  if (!cache.has(url)) {
    cache.set(
      url,
      readFile(path.join(root, url)).then((body) => ({ text: url.endsWith('.woff2') ? '' : body.toString(), size: url.endsWith('.woff2') ? body.length : gzipSync(body).length })),
    );
  }
  return cache.get(url);
}
async function scriptsOf(urls, seen = new Set()) {
  for (const url of urls) {
    if (seen.has(url)) continue;
    seen.add(url);
    const { text } = await load(url);
    await scriptsOf([...text.matchAll(/(?:from|import)\s*["'](\.{1,2}\/[^"']+\.js)["']/g)].map((m) => path.posix.join(path.posix.dirname(url), m[1])), seen);
  }
  return seen;
}
const sum = async (urls) => (await Promise.all([...urls].map(load))).reduce((n, f) => n + f.size, 0);
const all = (html, re) => new Set([...html.matchAll(re)].map((m) => m[1]));
/** The two typefaces in Latin script, which is all an English page uses. */
const fonts = (await readdir(path.join(root, '_astro'))).filter((f) => /-latin-(wght|opsz)-normal\..*\.woff2$/.test(f)).map((f) => `/_astro/${f}`);
if (fonts.length !== 2) throw new Error(`Expected two Latin font files, found ${fonts.length}.`);

const worst = Object.fromEntries(Object.keys(LIMITS).map((k) => [k, { kb: 0, page: '' }]));
const problems = [];
for (const file of files) {
  const page = '/' + file.split(path.sep).join('/').replace(/index\.html$/, '');
  const { text, size } = await load('/' + file.split(path.sep).join('/'));
  const found = {
    html: size,
    scripts: await sum(await scriptsOf(all(text, /<script[^>]*\ssrc="(\/[^"]+)"/g))),
    styles: await sum(all(text, /<link[^>]*rel="stylesheet"[^>]*href="(\/[^"]+)"/g)),
    fonts: await sum(fonts),
  };
  for (const [kind, bytes] of Object.entries(found)) {
    const kb = Math.round(bytes / 102.4) / 10;
    if (kb > worst[kind].kb) worst[kind] = { kb, page };
    if (kb > LIMITS[kind]) problems.push(`${page} has ${kb} KB of ${kind}; the limit is ${LIMITS[kind]} KB`);
  }
}
if (problems.length) {
  console.error(`✗ ${problems.length} page(s) over the size budget:\n` + problems.map((p) => '  ' + p).join('\n'));
  process.exit(1);
}
const list = Object.entries(worst).map(([kind, w]) => `${kind} ${w.kb} of ${LIMITS[kind]} KB (${w.page})`);
console.log(`✓ ${files.length} pages are within the size budget. Largest: ${list.join(', ')}.`);
