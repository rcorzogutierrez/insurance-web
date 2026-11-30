import type { APIRoute } from 'astro';
import { getImage } from '../../../lib/promos';

export const prerender = false;

// Sirve las imágenes de banner subidas desde /admin. Cada subida usa una clave nueva,
// así que se pueden guardar en caché para siempre.
export const GET: APIRoute = async ({ params }) => {
  let key = '';
  try { key = decodeURIComponent(params.key ?? ''); } catch { /* clave inválida */ }
  if (!/^img-[a-z0-9-]+-\d+$/.test(key)) return new Response('Not found', { status: 404 });
  const { value, metadata } = await getImage(key);
  if (!value) return new Response('Not found', { status: 404 });
  return new Response(value, {
    headers: {
      'content-type': metadata?.type ?? 'image/jpeg',
      'cache-control': 'public, max-age=31536000, immutable',
      'x-content-type-options': 'nosniff'
    }
  });
};
