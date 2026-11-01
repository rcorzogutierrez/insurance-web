# Danaidy Silva · Agente de seguros

Sitio bilingüe (español / inglés) para captar clientes por búsqueda orgánica y agendar citas.

- **Stack:** Astro 7, HTML/CSS estático, sin frameworks de UI. Muy rápido, ideal para SEO.
- **Idiomas:** español en `/`, inglés en `/en/`, con `hreflang` en cada página.
- **Páginas:** inicio + una página por seguro en cada idioma (`/seguros/salud/`, `/en/insurance/health/`, …).
- **SEO:** sitemap automático, `robots.txt`, datos estructurados (InsuranceAgency, Service, Breadcrumb), Open Graph.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Teléfono, email, licencia, redes, dominio | `src/config/site.ts` |
| Textos de la página (ES/EN) | `src/i18n/ui.ts` |
| Seguros: nombres, descripciones, páginas de servicio | `src/i18n/services.ts` |
| Colores y tipografía | `src/styles/global.css` |
| Fotos | `public/images/` |

El email y el número de licencia están vacíos: mientras lo estén, no se muestran.

## Publicar en Cloudflare Pages (gratis)

1. En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** y elige `insurance-web`.
2. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
3. (Opcional) En **Settings → Environment variables** añade `PUBLIC_LEADS_ENDPOINT` con la URL de la plataforma de leads.
4. Cada `git push` a `main` publica el sitio solo.
5. Cuando compres el dominio, conéctalo en **Custom domains** y actualiza `url` en `src/config/site.ts` y la línea `Sitemap:` de `public/robots.txt`.

## Formulario de citas → plataforma de leads

El formulario envía un `POST` con JSON a `PUBLIC_LEADS_ENDPOINT`:

```json
{
  "name": "María Pérez",
  "phone": "305 555 1234",
  "email": "maria@email.com",
  "interest": "auto",
  "interestLabel": "Auto",
  "preferredDate": "2026-11-03",
  "preferredTime": "11:00 AM",
  "language": "es",
  "page": "/seguros/auto/",
  "landingPage": "/seguros/auto/",
  "referrer": "https://www.google.com/",
  "utm": { "utm_source": "instagram" },
  "source": "website",
  "createdAt": "2026-11-01T22:40:00.000Z"
}
```

El endpoint debe aceptar CORS desde el dominio del sitio y responder `2xx`.
Si la variable no está definida, el formulario abre WhatsApp con los datos ya escritos, así no se pierde ningún cliente.

## Después de publicar

- Dar de alta el sitio en **Google Search Console** y enviar `sitemap-index.xml`.
- Crear o completar el **Perfil de Google Business** con el enlace al sitio.
- Poner el enlace del sitio en Instagram, Facebook y LinkedIn.
