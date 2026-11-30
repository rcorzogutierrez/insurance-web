import type { APIRoute } from 'astro';
import { activePromos, imageUrl, loadPromos, promoHref } from '../../lib/promos';

export const prerender = false;

// Promociones activas hoy para la franja del sitio. Pública y sin datos sensibles.
export const GET: APIRoute = async ({ url }) => {
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'es';
  type Out = {
    id: string; text: string; cta: string; href: string;
    image?: { src: string; alt: string; width?: number; height?: number };
  };
  let promos: Out[] = [];
  try {
    promos = activePromos(await loadPromos())
      .filter((p) => p[lang].text || p.image)
      .map((p) => ({
        id: p.id, text: p[lang].text, cta: p[lang].cta, href: promoHref(p, lang),
        ...(p.image ? {
          image: {
            src: imageUrl(p.image.key),
            alt: (lang === 'en' ? p.image.altEn : p.image.altEs) || p[lang].text || p.es.text,
            width: p.image.width, height: p.image.height
          }
        } : {})
      }));
  } catch (err) {
    console.error('No se pudieron leer las promociones', err);
  }
  return new Response(JSON.stringify({ promos }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=60'
    }
  });
};
