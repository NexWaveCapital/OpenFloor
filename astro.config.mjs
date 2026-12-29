// @ts-check
import { defineConfig, envField } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// The public address is set per environment at build time (SITE_URL), so the
// Development and Production builds each get correct canonical links and sitemap.
const site = process.env.SITE_URL || 'http://localhost:4321';

export default defineConfig({
  site,
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory' },
  integrations: [mdx(), sitemap()],
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
  env: {
    schema: {
      // production: indexable. development: noindex everywhere, robots.txt disallows all, preview banner.
      // local: same as development, for builds on a laptop.
      DEPLOY_ENV: envField.enum({
        context: 'server',
        access: 'public',
        values: ['production', 'development', 'local'],
        default: 'local',
      }),
      // Cloudflare Web Analytics site token. It is public (it appears in the page). Empty: no page counts.
      ANALYTICS_TOKEN: envField.string({ context: 'server', access: 'public', optional: true }),
    },
  },
});
