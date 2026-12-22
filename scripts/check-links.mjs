#!/usr/bin/env node
/**
 * Checks every internal link and in-page anchor in the built site. Exits non-zero if any
 * link points to a page or #id that does not exist, so placeholder links cannot ship. Also checks
 * that every page has what apps need to show a preview of a shared link: title, description, picture.
 * Usage: node scripts/check-links.mjs dist
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(process.argv[2] ?? 'dist');

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const files = await walk(root);
const idsByPage = new Map();
const linksByPage = new Map();
const previewByPage = new Map();

for (const file of files) {
  const html = await readFile(file, 'utf8');
  const rel = '/' + path.relative(root, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  idsByPage.set(rel, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  const meta = (property) => html.match(new RegExp(`<meta property="${property}" content="([^"]+)"`))?.[1];
  previewByPage.set(rel, {
    'og:title': meta('og:title'),
    'og:description': meta('og:description'),
    'og:url': meta('og:url'),
    'og:image': meta('og:image'),
    icon: html.match(/<link rel="apple-touch-icon" href="([^"]+)"/)?.[1],
  });
  linksByPage.set(rel, [...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&')));
}

async function exists(p) {
  try {
    const s = await stat(path.join(root, p));
    return s.isFile() || (await stat(path.join(root, p, 'index.html'))).isFile();
  } catch {
    return false;
  }
}

const problems = [];
let checked = 0;
for (const [page, links] of linksByPage) {
  for (const href of links) {
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    checked++;
    const url = new URL(href, `http://site${page}`);
    const target = url.pathname;
    if (!idsByPage.has(target) && !(await exists(target))) {
      problems.push(`${page} → ${href} (page not found)`);
      continue;
    }
    if (url.hash) {
      const id = decodeURIComponent(url.hash.slice(1));
      const ids = idsByPage.get(target);
      if (ids && !ids.has(id)) problems.push(`${page} → ${href} (no element with id="${id}")`);
    }
  }
}

for (const [page, preview] of previewByPage) {
  const missing = Object.keys(preview).filter((key) => !preview[key]);
  if (missing.length) {
    problems.push(`${page} has no ${missing.join(', ')} for link previews`);
    continue;
  }
  // Apps need a full address for the picture, on the same site as the page.
  const image = URL.canParse(preview['og:image']) ? new URL(preview['og:image']) : undefined;
  if (image?.origin !== new URL(preview['og:url']).origin || !(await exists(image.pathname))) {
    problems.push(`${page} → ${preview['og:image']} (preview picture not found)`);
  }
  if (!(await exists(preview.icon))) problems.push(`${page} → ${preview.icon} (icon not found)`);
}

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s) with links or link previews:\n` + problems.map((p) => '  ' + p).join('\n'));
  process.exit(1);
}
console.log(`✓ ${checked} internal links across ${files.length} pages all resolve, and every page has a link preview.`);
