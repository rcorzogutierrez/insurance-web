import type { APIRoute } from 'astro';
import { activePromos, loadPromos, promoHref } from '../../lib/promos';

export const prerender = false;

// Promociones activas hoy para la franja del sitio. Pública y sin datos sensibles.
export const GET: APIRoute = async ({ url }) => {
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'es';
  let promos: { id: string; text: string; cta: string; href: string }[] = [];
  try {
    promos = activePromos(await loadPromos())
      .filter((p) => p[lang].text)
      .map((p) => ({ id: p.id, text: p[lang].text, cta: p[lang].cta, href: promoHref(p, lang) }));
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
