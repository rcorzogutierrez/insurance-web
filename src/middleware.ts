// Una sola dirección para la web: https://danaidysilva.com
// Manda http:// y www. a esa dirección (301), conservando la página y los parámetros.
// Corre en las páginas que se generan en el servidor; las estáticas ya tienen su etiqueta canónica.
import { defineMiddleware } from 'astro:middleware';

const HOST = 'danaidysilva.com';

export const onRequest = defineMiddleware((context, next) => {
  if (context.isPrerendered) return next();
  const url = context.url;
  const host = url.hostname;
  // Solo el dominio real; localhost y *.workers.dev quedan igual.
  if (host !== HOST && host !== `www.${HOST}`) return next();
  const visitor = context.request.headers.get('cf-visitor') ?? '';
  const isHttp = url.protocol === 'http:' || visitor.includes('"scheme":"http"');
  if (host === HOST && !isHttp) return next();
  return Response.redirect(`https://${HOST}${url.pathname}${url.search}`, 301);
});
