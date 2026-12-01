// Promociones programadas: se guardan en Cloudflare KV y se editan desde /admin.
import { env } from 'cloudflare:workers';
import { home } from '../i18n/ui';
import { services, serviceUrl, type Lang } from '../i18n/services';
import { enrollmentPath } from '../config/enrollment';

export type PromoTarget = 'agenda' | 'enrollment' | 'service';

export interface Promo {
  id: string;
  campaign: string;
  start: string; // AAAA-MM-DD (hora de Miami), incluido
  end: string; // AAAA-MM-DD (hora de Miami), incluido
  paused: boolean;
  target: PromoTarget;
  interest: string; // id del seguro relacionado ('' = ninguno)
  es: { text: string; cta: string };
  en: { text: string; cta: string };
  /** Banner gráfico opcional para la web en español (se guarda en KV con la clave indicada) */
  image?: { key: string; keySm?: string; width?: number; height?: number; altEs: string; altEn: string };
  /** Banner para la web en inglés. Sin él, la versión en inglés no muestra banner. */
  imageEn?: { key: string; keySm?: string; width?: number; height?: number; alt: string };
  updatedAt: string;
}

export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const IMAGE_MAX_BYTES = 3 * 1024 * 1024;

export async function putImage(key: string, file: File) {
  await kv().put(key, await file.arrayBuffer(), { metadata: { type: file.type } });
}
export async function getImage(key: string) {
  return kv().getWithMetadata<{ type: string }>(key, 'arrayBuffer');
}
export async function deleteImage(key: string) {
  await kv().delete(key);
}
export const imageUrl = (key: string) => `/api/promo-image/${key}/`;

export type PromoStatus = 'active' | 'scheduled' | 'ended' | 'paused';

const KEY = 'promos';
const kv = () => (env as unknown as { PROMOS: KVNamespace }).PROMOS;

/** Fecha de hoy en Miami, AAAA-MM-DD */
export const todayMiami = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());

export async function loadPromos(): Promise<Promo[]> {
  const raw = await kv().get<Promo[]>(KEY, 'json');
  return Array.isArray(raw) ? raw : [];
}

export async function savePromos(list: Promo[]) {
  await kv().put(KEY, JSON.stringify(list));
}

export function statusOf(p: Promo, today = todayMiami()): PromoStatus {
  if (p.paused) return 'paused';
  if (today < p.start) return 'scheduled';
  if (today > p.end) return 'ended';
  return 'active';
}

/** Activas hoy, la que termina antes primero (la más urgente). */
export function activePromos(list: Promo[], today = todayMiami()) {
  return list
    .filter((p) => statusOf(p, today) === 'active')
    .sort((a, b) => a.end.localeCompare(b.end));
}

/** Enlace del botón, con UTM para que el CRM sepa qué promoción trajo la cita. */
export function promoHref(p: Promo, lang: Lang) {
  const q = new URLSearchParams({ utm_source: 'sitio', utm_medium: 'promo', utm_campaign: p.campaign });
  if (p.interest) q.set('interes', p.interest);
  const svc = services.find((s) => s.id === p.interest);
  const base =
    p.target === 'enrollment' ? enrollmentPath[lang]
    : p.target === 'service' && svc ? serviceUrl(svc, lang)
    : home[lang];
  return `${base}?${q}#agenda`;
}

export const slugify = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

/** Lo que ve el visitante: texto, enlace e imagen del idioma pedido (nunca la imagen de otro idioma). */
export type PublicPromo = {
  id: string; text: string; cta: string; href: string;
  image?: { src: string; srcset?: string; alt: string; width?: number; height?: number };
};

export function publicPromos(list: Promo[], lang: Lang): PublicPromo[] {
  return activePromos(list)
    .map((p) => {
      const img = lang === 'en'
        ? (p.imageEn && { key: p.imageEn.key, keySm: p.imageEn.keySm, alt: p.imageEn.alt, width: p.imageEn.width, height: p.imageEn.height })
        : (p.image && { key: p.image.key, keySm: p.image.keySm, alt: p.image.altEs, width: p.image.width, height: p.image.height });
      return {
        id: p.id, text: p[lang].text, cta: p[lang].cta, href: promoHref(p, lang),
        ...(img ? { image: {
          src: imageUrl(img.key),
          // Versión liviana de 800 px para el celular (si el panel la generó)
          ...(img.keySm && img.width ? { srcset: `${imageUrl(img.keySm)} 800w, ${imageUrl(img.key)} ${img.width}w` } : {}),
          alt: img.alt || p[lang].text, width: img.width, height: img.height } } : {})
      };
    })
    .filter((p) => p.text || p.image);
}
