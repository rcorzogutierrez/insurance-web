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
      .map((p) => {
        // Cada idioma usa su propia imagen; nunca se muestra la de otro idioma.
        const img = lang === 'en'
          ? (p.imageEn && { key: p.imageEn.key, alt: p.imageEn.alt, width: p.imageEn.width, height: p.imageEn.height })
          : (p.image && { key: p.image.key, alt: p.image.altEs, width: p.image.width, height: p.image.height });
        return {
          id: p.id, text: p[lang].text, cta: p[lang].cta, href: promoHref(p, lang),
          ...(img ? { image: { src: imageUrl(img.key), alt: img.alt || p[lang].text, width: img.width, height: img.height } } : {})
        };
      })
      .filter((p) => p.text || p.image);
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
