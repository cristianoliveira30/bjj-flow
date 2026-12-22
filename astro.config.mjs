// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://thebjjflow.com',
  i18n: {
    locales: ['en', 'pt'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
