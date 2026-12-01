import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config/site.ts';
import { services } from './src/i18n/services.ts';

// Las páginas públicas se generan al pedirlas (traen la promoción del día),
// así que se listan aquí para que entren al sitemap.
const publicPaths = [
  '/', '/en/', '/inscripcion-abierta/', '/en/open-enrollment/', '/notary-public/', '/en/notary-public/',
  ...services.flatMap((s) => [`/seguros/${s.es.slug}/`, `/en/insurance/${s.en.slug}/`])
];

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  // Las páginas siguen prerenderizadas (HTML estático). Solo la Action del formulario
  // y las páginas de confirmación corren en el servidor (Cloudflare Workers).
  // Las fotos ya van optimizadas en public/images: no hace falta Cloudflare Images.
  adapter: cloudflare({ imageService: 'passthrough' }),
  // Sin sesiones: el sitio no las usa, así no hace falta un KV en Cloudflare.
  session: false,
  // El CSS es pequeño (~10 KB): va dentro del HTML y no bloquea la primera pintura.
  build: { inlineStylesheets: 'always' },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false }
  },
  env: {
    schema: {
      // Token del CRM: solo en el servidor, nunca llega al navegador.
      CRM_INTAKE_TOKEN: envField.string({ context: 'server', access: 'secret' }),
      TURNSTILE_SECRET: envField.string({ context: 'server', access: 'secret' }),
      // Clave pública del widget de Turnstile: se incrusta en el HTML al compilar.
      PUBLIC_TURNSTILE_SITEKEY: envField.string({ context: 'client', access: 'public' })
    }
  },
  // Las alternativas de idioma (hreflang) van en el <head> de cada página,
  // porque las URLs de servicios cambian de slug entre idiomas.
  integrations: [sitemap({
    customPages: publicPaths.map((p) => new URL(p, site.url).href),
    filter: (page) => !/\/(gracias|en\/thanks|admin)\/$/.test(page)
  })]
});
