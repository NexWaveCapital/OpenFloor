#!/usr/bin/env node
/**
 * Draws the two pictures that apps use for a shared or saved link:
 *   public/share/openfloor-academy.png  1200 × 630, from card.html
 *   public/apple-touch-icon.png         180 × 180, from public/favicon.svg with square corners (iOS rounds them)
 * Only needed after a change to the logo, name or colours. Playwright is not a project dependency:
 *   npm install --no-save playwright && npx playwright install chromium
 *   node scripts/share-image/render.mjs
 * Apps keep old previews for days, so give the picture a new file name (site.shareImage) when it changes.
 */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const file = (path) => fileURLToPath(new URL(path, import.meta.url));

const browser = await chromium.launch();

const card = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await card.goto(new URL('card.html', import.meta.url).href);
await card.evaluate(() => document.fonts.ready);
await card.screenshot({ path: file('../../public/share/openfloor-academy.png') });

const favicon = await readFile(file('../../public/favicon.svg'), 'utf8');
const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
await icon.setContent(`<style>body{margin:0}svg{display:block;width:180px}</style>${favicon.replace(' rx="8"', '')}`);
await icon.screenshot({ path: file('../../public/apple-touch-icon.png') });

await browser.close();
