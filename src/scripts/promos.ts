// Una sola petición por página para la franja y el banner con imagen.
export type PublicPromo = {
  id: string; text: string; cta: string; href: string;
  image?: { src: string; alt: string; width?: number; height?: number };
};

let cache: Promise<PublicPromo[]> | null = null;

export function getPromos(lang: string): Promise<PublicPromo[]> {
  cache ??= fetch(`/api/promos.json?lang=${lang === 'en' ? 'en' : 'es'}`)
    .then((r) => (r.ok ? r.json() : { promos: [] }))
    .then((d: { promos?: PublicPromo[] }) => d.promos ?? [])
    .catch(() => []);
  return cache;
}
