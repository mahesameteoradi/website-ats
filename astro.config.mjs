import { defineConfig } from 'astro/config';
import { SITE_CONFIG } from './src/config.js';

export default defineConfig({
  site: SITE_CONFIG.site,
  base: SITE_CONFIG.base,
  output: 'static',
});
