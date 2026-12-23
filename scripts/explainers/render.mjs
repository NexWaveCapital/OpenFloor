#!/usr/bin/env node
/**
 * Draws the short explainer videos in public/explainers/ from src/data/media/explainers.ts (the script)
 * and scenes.js (the pictures). Each frame is a pure function of time, so a run gives the same video every time.
 * Only needed after a change to a script, a scene, the pricing code or the colours. Needs ffmpeg, and Playwright,
 * which is not a project dependency:
 *   npm install --no-save playwright && npx playwright install chromium
 *   node scripts/explainers/render.mjs                       all videos
 *   node scripts/explainers/render.mjs <id> [<id> …]         some of them
 *   node scripts/explainers/render.mjs --stills <folder> [<id> …]   one picture per line of the script, to check
 */
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire, stripTypeScriptTypes } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { beatStarts, explainers } from '../../src/data/media/explainers.ts';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const out = path.join(root, 'public/explainers');
const FPS = 30;
const PARALLEL = 3;
/** The line of the script whose last moment is the still picture shown before the video plays. */
const POSTER = {
  'how-a-market-order-fills': 5,
  'how-a-candle-forms': 6,
  'a-long-call-at-expiration': 6,
  'how-time-decay-works': 4,
  'how-futures-settle-every-day': 6,
  'why-big-losses-are-hard-to-recover': 6,
};

const args = process.argv.slice(2);
const stills = args[0] === '--stills' ? path.resolve(args.splice(0, 2)[1]) : null;
const videos = args.length ? explainers.filter((e) => args.includes(e.id)) : explainers;
if (!videos.length) throw new Error(`No explainer called ${args.join(', ')}.`);

/** The light theme's colours, read from the site's tokens. */
const tokens = Object.fromEntries(
  [...(await readFile(path.join(root, 'src/styles/tokens.css'), 'utf8')).matchAll(/--([\w-]+):\s*(?:light-dark\()?(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]),
);

const ORIGIN = 'http://explainer.local';
const types = { '.js': 'text/javascript', '.ts': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const PAGE = `<!doctype html><style>
@font-face { font-family: 'Inter Variable'; font-weight: 100 900; src: url('/node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'); }
@font-face { font-family: 'Source Serif 4 Variable'; font-weight: 200 900; src: url('/node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2'); }
</style><canvas width="1920" height="1080"></canvas>`;

const browser = await chromium.launch();

async function open(video) {
  const page = await browser.newPage();
  page.on('pageerror', (err) => console.error(`${video.id}: ${err.message}`));
  await page.route(`${ORIGIN}/**`, async (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === '/') return route.fulfill({ contentType: 'text/html', body: PAGE });
    let body = await readFile(path.join(root, pathname));
    const ext = path.extname(pathname);
    if (ext === '.ts') body = stripTypeScriptTypes(body.toString());
    return route.fulfill({ contentType: types[ext], body });
  });
  await page.goto(ORIGIN);
  await page.evaluate(
    async ({ video, starts, tokens }) => {
      const { makeKit } = await import('/scripts/explainers/kit.js');
      const { scenes } = await import('/scripts/explainers/scenes.js');
      await Promise.all(['500 40px "Inter Variable"', '600 40px "Source Serif 4 Variable"'].map((f) => document.fonts.load(f)));
      const logo = new Image();
      logo.src = '/public/favicon.svg';
      await logo.decode();
      const canvas = document.querySelector('canvas');
      const kit = makeKit(canvas.getContext('2d'), tokens, logo);
      window.shot = (t, quality = 0.95) => {
        kit.frame(video, scenes[video.id], starts, t);
        return canvas.toDataURL('image/jpeg', quality).slice(23);
      };
    },
    { video, starts: beatStarts(video.script), tokens },
  );
  return page;
}

const jpeg = async (page, t, quality) => Buffer.from(await page.evaluate(([t, q]) => window.shot(t, q), [t, quality]), 'base64');

async function render(video) {
  const starts = beatStarts(video.script);
  const page = await open(video);
  if (stills) {
    for (let i = 0; i < video.script.length; i++) await writeFile(path.join(stills, `${video.id}-${i + 1}.jpg`), await jpeg(page, starts[i + 1] - 0.1, 0.9));
    return page.close();
  }
  const file = path.join(out, `${video.id}.mp4`);
  const encoder = spawn(
    'ffmpeg',
    ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-',
      '-c:v', 'libx264', '-preset', 'slow', '-tune', 'animation', '-crf', '22', '-pix_fmt', 'yuv420p', '-vf', 'scale=in_range=full:out_range=tv',
      '-color_range', 'tv', '-movflags', '+faststart', '-map_metadata', '-1', file],
    { stdio: ['pipe', 'inherit', 'inherit'] },
  );
  const done = once(encoder, 'close');
  const frames = Math.round(starts.at(-1) * FPS);
  for (let i = 0; i < frames; i++) if (!encoder.stdin.write(await jpeg(page, i / FPS))) await once(encoder.stdin, 'drain');
  encoder.stdin.end();
  const [code] = await done;
  if (code) throw new Error(`ffmpeg failed on ${video.id}.`);
  await writeFile(path.join(out, `${video.id}.jpg`), await jpeg(page, starts[POSTER[video.id]] - 0.1, 0.85));
  await page.close();
  console.log(`${video.id}: ${starts.at(-1)} s`);
}

await mkdir(stills ?? out, { recursive: true });
const queue = [...videos];
await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    while (queue.length) await render(queue.shift());
  }),
);
await browser.close();
