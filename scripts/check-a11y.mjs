#!/usr/bin/env node
/**
 * Accessibility check of every page in the built site. Exits non-zero if a page has a problem.
 *   1. axe-core (WCAG 2.2 A and AA, and its best practices) in the light theme on a computer screen and in the
 *      dark theme on a phone screen, with every "show more" section open.
 *   2. No sideways scrolling at 320 pixels wide, which equals a computer screen enlarged to 400% (WCAG 1.4.10),
 *      or on a phone with wide letter and word spacing (WCAG 1.4.12).
 * Automated checks find only part of the problems; docs/ACCESSIBILITY.md lists what to check by hand.
 *
 * Needs Playwright, which is not a project dependency:
 *   npm install --no-save playwright && npx playwright install chromium
 *   npm run build && npm run check:a11y                 every page
 *   npm run check:a11y -- /tools/ /options/delta/       pages whose address starts with one of these
 */
import { createReadStream } from 'node:fs';
import { readdir, readFile, stat } from 'node:fs/promises';
import http from 'node:http';
import { createRequire } from 'node:module';
import { availableParallelism } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const axe = await readFile(require.resolve('axe-core/axe.min.js'), 'utf8');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const only = process.argv.slice(2);

const SETUPS = {
  'computer, light': { viewport: { width: 1280, height: 900 }, colorScheme: 'light' },
  'phone, dark': { viewport: { width: 390, height: 844 }, colorScheme: 'dark', isMobile: true, hasTouch: true },
};
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
// Letters come out slightly wider on some devices, so a page must fit with a little room to spare.
const ROOM_TO_SPARE = '* { letter-spacing: 0.02em !important; }';
const WIDE_SPACING = '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' };

async function walk(dir) {
  const found = await Promise.all(
    (await readdir(dir, { withFileTypes: true })).map((e) => {
      const full = path.join(dir, e.name);
      return e.isDirectory() ? walk(full) : e.name.endsWith('.html') ? [full] : [];
    }),
  );
  return found.flat();
}
const pages = (await walk(root))
  .map((f) => '/' + path.relative(root, f).split(path.sep).join('/').replace(/index\.html$/, ''))
  .filter((p) => !only.length || only.some((o) => p.startsWith(o)))
  .sort();
if (!pages.length) throw new Error('No pages found. Run "npm run build" first.');

const server = http.createServer(async (req, res) => {
  let file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
    await stat(file);
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(res);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ready) => server.listen(0, '127.0.0.1', ready));
const origin = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch();
const problems = [];
const jobs = pages.flatMap((page) => Object.keys(SETUPS).map((setup) => ({ page, setup })));
const total = jobs.length;
const tooWide = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;

async function worker() {
  const tabs = {};
  for (const [name, options] of Object.entries(SETUPS)) {
    tabs[name] = await (await browser.newContext({ ...options, reducedMotion: 'reduce' })).newPage();
  }
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const tab = tabs[job.setup];
    const report = (text) => problems.push(`${job.page} (${job.setup}): ${text}`);
    await tab.setViewportSize(SETUPS[job.setup].viewport);
    await tab.goto(origin + job.page);
    await tab.evaluate(() => document.querySelectorAll('main details').forEach((d) => (d.open = true)));
    await tab.evaluate(axe);
    const violations = await tab.evaluate(
      async (tags) => (await window.axe.run(document, { runOnly: { type: 'tag', values: tags }, resultTypes: ['violations'] })).violations,
      TAGS,
    );
    for (const v of violations) report(`${v.help} [${v.id}] at ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(', ')}`);
    if (!SETUPS[job.setup].isMobile) continue;
    await tab.setViewportSize({ width: 320, height: 800 });
    await tab.addStyleTag({ content: ROOM_TO_SPARE });
    const narrow = await tab.evaluate(tooWide);
    if (narrow > 0) report(`scrolls sideways by ${narrow}px on a screen 320px wide`);
    await tab.setViewportSize({ width: 390, height: 844 });
    await tab.addStyleTag({ content: WIDE_SPACING });
    const spaced = await tab.evaluate(tooWide);
    if (spaced > 0) report(`scrolls sideways by ${spaced}px with wide text spacing`);
  }
}
await Promise.all(Array.from({ length: Math.min(8, availableParallelism() + 1) }, worker));
await browser.close();
server.close();

if (problems.length) {
  console.error(`✗ ${problems.length} accessibility problem(s):\n` + problems.sort().map((p) => '  ' + p).join('\n'));
  process.exit(1);
}
console.log(`✓ ${pages.length} pages checked in ${Object.keys(SETUPS).length} set-ups (${total} checks): no accessibility problems found.`);
