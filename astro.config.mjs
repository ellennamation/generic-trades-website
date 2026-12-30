import { defineConfig } from 'astro/config';

// When hosting under a sub-path (for example GitHub Pages project sites),
// build with BASE_PATH=/generic-trades-website. Every internal link respects it.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
