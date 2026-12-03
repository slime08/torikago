import { gameUrls, gamePublication } from './scripts/game-publication.mjs';
// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://torikago.net',
  integrations: [sitemap({
    filter: (page) => !/\/(?:404(?:\.html)?|gyosei|shiho-shoshi)\/?$/.test(new URL(page).pathname),
    customPages: gameUrls(process.cwd())
  }), gamePublication(process.cwd())],
  build: {
    format: 'directory'
  }
});
