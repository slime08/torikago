// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://torikago.net',
  integrations: [sitemap({
    filter: (page) => !/\/(?:404(?:\.html)?|gyosei|shiho-shoshi)\/?$/.test(new URL(page).pathname),
    customPages: ['https://torikago.net/forklift/', 'https://torikago.net/pig-sweeper/', 'https://torikago.net/crack-arena/', 'https://torikago.net/games/sodate-taberu/', 'https://torikago.net/games/shopping-district-mystery/']
  })],
  build: {
    format: 'directory'
  }
});
