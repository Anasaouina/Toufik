import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

// Load .env explicitly. SITE_URL is required for canonical URLs, Open Graph,
// the sitemap and robots.txt. Host build environments can also provide it.
const mode = process.env.NODE_ENV ?? 'production';
const env = loadEnv(mode, process.cwd(), '');
const siteUrl = (
  process.env.SITE_URL ||
  env.SITE_URL ||
  'https://your-domain.com'
).replace(/\/+$/, '');

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  vite: {
    build: {
      chunkSizeWarningLimit: 560,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
