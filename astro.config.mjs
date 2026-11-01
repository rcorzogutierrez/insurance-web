import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config/site.ts';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false }
  },
  // Las alternativas de idioma (hreflang) van en el <head> de cada página,
  // porque las URLs de servicios cambian de slug entre idiomas.
  integrations: [sitemap()]
});
