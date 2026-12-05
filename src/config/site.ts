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
  email: 'dsilvaperdomo@gmail.com',
  // Número de licencia de Florida. Vacío = no se muestra.
  license: '',

  social: {
    instagram: 'https://www.instagram.com/danaidysilva_agentinsurance/',
    facebook: 'https://www.facebook.com/DanaidySilva/',
    linkedin: 'https://www.linkedin.com/in/danaidy-silva-perdomo-2bb324191/'
  }
} as const;
// Los envíos del formulario van al CRM Lead desde el servidor (src/actions/index.ts).

export const telHref = `tel:${site.phone}`;
export const waHref = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
