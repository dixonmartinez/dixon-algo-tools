import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://dixonmartinez.github.io',
  base: '/dixon-algo-tools',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()]
});
