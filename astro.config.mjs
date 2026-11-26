import { defineConfig } from 'astro/config';

// Update `site` after the Cloudflare Pages project is created.
export default defineConfig({
  site: 'https://pillow-portfolio.pages.dev',
  build: {
    format: 'directory',
  },
  trailingSlash: 'always',
});
