import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://quickfincalc.com',
  output: 'static',
  integrations: [sitemap()],
});
