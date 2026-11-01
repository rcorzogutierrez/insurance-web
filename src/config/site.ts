// Datos del negocio. Todo lo que cambie (teléfono, redes, dominio, licencia)
// se edita aquí y se actualiza en todo el sitio.

export const site = {
  name: 'Danaidy Silva',
  // Dominio definitivo. Cámbialo cuando compres el dominio real.
  url: 'https://danaidysilva.com',
  city: 'Miami',
  region: 'FL',
  areaServed: ['Miami-Dade', 'Broward', 'Palm Beach', 'Florida'],

  phone: '+17862292891',
  phoneDisplay: '(786) 229-2891',
  whatsapp: '17862292891',
  // Déjalo vacío para ocultarlo en el sitio.
  email: '',
  // Número de licencia de Florida. Vacío = no se muestra.
  license: '',

  social: {
    instagram: 'https://www.instagram.com/danaidysilva_agentinsurance/',
    facebook: 'https://www.facebook.com/DanaidySilva/',
    linkedin: 'https://www.linkedin.com/in/danaidy-silva-perdomo-2bb324191/'
  },

  // Plataforma de leads: URL que recibe un POST con JSON por cada solicitud de cita.
  // Se define en Cloudflare Pages como variable PUBLIC_LEADS_ENDPOINT.
  // Si está vacía, el formulario abre WhatsApp con los datos ya escritos.
  leadsEndpoint: (import.meta.env?.PUBLIC_LEADS_ENDPOINT as string | undefined) ?? ''
} as const;

export const telHref = `tel:${site.phone}`;
export const waHref = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
