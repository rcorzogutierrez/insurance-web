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

## Formulario de citas → CRM Lead

Cada envío va al CRM de la empresa (`POST https://crm-lead-follow-up.web.app/api/intake`), que crea el
contacto, el negocio y la llamada para el vendedor. El sitio no guarda los datos ni manda correos.

- La llamada al CRM la hace el servidor, con una Astro Action (`src/actions/index.ts`). El token nunca llega al navegador.
- Antispam antes de llamar al CRM: campo trampa `website`, tiempo mínimo de 3 s (`startedAt`) y Cloudflare Turnstile verificado en el servidor.
- `submissionId` (UUID por envío): un reenvío no duplica el negocio.
- Se envían `page` (origen + ruta, sin query) y los UTM, leídos del referer. El día y la hora preferidos y el idioma van en `message`.
- Sin JavaScript, el formulario se envía de forma nativa a `/gracias/` (o `/en/thanks/`), que muestra el resultado.
  Turnstile necesita JavaScript, así que en ese caso la página ofrece WhatsApp y teléfono.

## Variables

| Nombre | Tipo | Dónde |
|---|---|---|
| `CRM_INTAKE_TOKEN` | secreto (servidor) | Token de la integración "Sitio web" de la empresa en CRM Lead |
| `TURNSTILE_SECRET` | secreto (servidor) | Clave secreta del widget de Turnstile |
| `PUBLIC_TURNSTILE_SITEKEY` | pública (se incrusta al compilar) | Clave de sitio del widget de Turnstile |

En local: copia `.dev.vars.example` como `.dev.vars` **y** como `.env` (ambos ignorados por git). Las claves de
prueba de Turnstile que trae siempre pasan.

## Publicar en Cloudflare Workers (gratis)

El adaptador de Astro para Cloudflare publica en **Workers** (con archivos estáticos); Pages ya no se usa.
Las páginas siguen siendo HTML estático; solo la Action y las páginas de confirmación corren en el Worker.

1. **Turnstile:** en Cloudflare → **Turnstile → Add widget**. Hostnames: el subdominio `*.workers.dev` del Worker
   y el dominio propio cuando lo tengas. Te da la *Site key* y la *Secret key*.
2. **Worker conectado a GitHub:** **Workers & Pages → Create → Import a repository** → `insurance-web`.
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - En **Build variables** añade `PUBLIC_TURNSTILE_SITEKEY`, que hace falta al compilar.
3. **Secretos del Worker:** en el Worker → **Settings → Variables and Secrets** añade, como *Secret*,
   `CRM_INTAKE_TOKEN` y `TURNSTILE_SECRET`. También puedes usar `npx wrangler secret put CRM_INTAKE_TOKEN`.
4. Cada `git push` a `main` publica solo. La dirección gratis es `insurance-web.<tu-subdominio>.workers.dev`.
5. Cuando compres el dominio, conéctalo en el Worker → **Settings → Domains & Routes**, añádelo al widget de
   Turnstile y actualiza `url` en `src/config/site.ts` y la línea `Sitemap:` de `public/robots.txt`.

Publicar a mano desde tu equipo: `npm run build && npx wrangler deploy` (con `.env` que tenga `PUBLIC_TURNSTILE_SITEKEY`).

## Probar el formulario

1. En local con `.dev.vars` y un token de prueba del CRM: enviar el formulario crea un negocio "Llamar" en *Hoy*.
2. Reenviar el mismo formulario (mismo `submissionId`) responde 200 y no duplica.
3. Con el token mal, el sitio muestra el error amable y en el log del Worker aparece `CRM intake respondió 401`.

## Después de publicar

- Dar de alta el sitio en **Google Search Console** y enviar `sitemap-index.xml`.
- Crear o completar el **Perfil de Google Business** con el enlace al sitio.
- Poner el enlace del sitio en Instagram, Facebook y LinkedIn.
