/**
 * Thin wrapper around Pagefind, the static search index built after `astro build`.
 * The index is loaded on first use, so pages that never search never download it.
 */
interface PagefindResultData {
  url: string;
  excerpt: string;
  meta: { title?: string; section?: string };
}

interface Pagefind {
  options(opts: Record<string, unknown>): Promise<void>;
  search(query: string): Promise<{ results: { id: string; data(): Promise<PagefindResultData> }[] }>;
}

export interface SearchHit {
  url: string;
  title: string;
  section: string;
  /** Pagefind's excerpt: escaped page text with <mark> around matched words. */
  excerptHtml: string;
}

let loader: Promise<Pagefind> | undefined;

function loadPagefind(): Promise<Pagefind> {
  loader ??= (async () => {
    const path = '/pagefind/pagefind.js';
    const pagefind = (await import(/* @vite-ignore */ path)) as Pagefind;
    await pagefind.options({ excerptLength: 22 });
    return pagefind;
  })();
  loader.catch(() => (loader = undefined));
  return loader;
}

export async function search(query: string, limit = 8): Promise<{ total: number; hits: SearchHit[] }> {
  const pagefind = await loadPagefind();
  const response = await pagefind.search(query);
  const data = await Promise.all(response.results.slice(0, limit).map((r) => r.data()));
  return {
    total: response.results.length,
    hits: data.map((d) => ({
      url: d.url,
      title: d.meta.title ?? d.url,
      section: d.meta.section ?? '',
      excerptHtml: d.excerpt,
    })),
  };
}

/** Renders hits into a list. Titles and sections go in as text; only Pagefind's excerpt is HTML. */
export function renderHits(list: HTMLElement, hits: SearchHit[]) {
  list.replaceChildren(
    ...hits.map((hit) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = hit.url;
      a.className = 'search-hit';
      const top = document.createElement('span');
      top.className = 'search-hit-top';
      const title = document.createElement('span');
      title.className = 'search-hit-title';
      title.textContent = hit.title;
      top.append(title);
      if (hit.section) {
        const section = document.createElement('span');
        section.className = 'search-hit-section';
        section.textContent = hit.section;
        top.append(section);
      }
      const excerpt = document.createElement('span');
      excerpt.className = 'search-hit-excerpt';
      excerpt.innerHTML = hit.excerptHtml;
      a.append(top, excerpt);
      li.append(a);
      return li;
    }),
  );
}

export const SEARCH_UNAVAILABLE =
  'Search runs on the built site. Run "npm run build" and "npm run preview" to try it locally.';
