import type { APIRoute } from 'astro';
import { DEPLOY_ENV } from 'astro:env/server';

/** Production invites crawlers and points them to the sitemap; every other build turns them away. */
export const GET: APIRoute = ({ site }) => {
  const body =
    DEPLOY_ENV === 'production'
      ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`
      : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
