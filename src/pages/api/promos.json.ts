import type { APIRoute } from 'astro';
import { loadPromos, publicPromos, type PublicPromo } from '../../lib/promos';

export const prerender = false;

// Promociones activas hoy. Las páginas ya las traen del servidor; esto queda para otros usos.
export const GET: APIRoute = async ({ url }) => {
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'es';
  let promos: PublicPromo[] = [];
  try { promos = publicPromos(await loadPromos(), lang); } catch (err) { console.error('No se pudieron leer las promociones', err); }
  return new Response(JSON.stringify({ promos }), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=60' }
  });
};
