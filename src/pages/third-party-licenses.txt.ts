import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';

/** Files from these packages are sent to visitors, so their license notices go with them. */
const shipped = [
  { name: 'Inter (typeface)', file: '@fontsource-variable/inter/LICENSE' },
  { name: 'Source Serif 4 (typeface)', file: '@fontsource-variable/source-serif-4/LICENSE' },
  { name: 'Astro (page scripts)', file: 'astro/LICENSE' },
  { name: 'Pagefind (search)', file: 'pagefind/LICENSE/LICENSE' },
];
/** Several icons in src/components/ui/icons.ts follow shapes from these sets, which are not installed as packages. */
const lucide = { name: 'Lucide and Feather (icon shapes)', file: 'src/data/licenses/lucide.txt' };

export const GET: APIRoute = () => {
  const files = [...shipped.map(({ name, file }) => ({ name, file: path.join('node_modules', file) })), lucide];
  const parts = files.map(({ name, file }) => {
    const text = readFileSync(path.join(process.cwd(), file), 'utf8').trim();
    return `${'='.repeat(78)}\n${name}\n${'='.repeat(78)}\n\n${text}\n`;
  });
  const body = `Third-party software and fonts delivered with this website, and their licenses.\n\n${parts.join('\n')}`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
