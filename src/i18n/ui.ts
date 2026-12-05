import type { Lang } from './services';

export const home: Record<Lang, string> = { es: '/', en: '/en/' };
export const thanks: Record<Lang, string> = { es: '/gracias/', en: '/en/thanks/' };

export const ui = {
  es: {
    htmlLang: 'es',
    locale: 'es_US',
    role: 'Agente de seguros',
    nav: { services: 'Seguros', how: 'Cómo funciona', about: 'Sobre mí', book: 'Agenda tu cita' },
    switchTo: 'English',
    switchLabel: 'Ver en inglés',
    metaTitle: 'Danaidy Silva | Agente de seguros en Miami · Salud, vida, auto y más',
    metaDesc: 'Agente de seguros bilingüe en Miami. Salud y Obamacare, vida, Medicare, auto, hogar, seguros comerciales y dental. Agenda una cita gratis en español o inglés.',
    hero: {
      lines: ['Protege lo que', 'más quieres,', 'sin letra pequeña.'],
      sub: 'Seguros de salud, vida, Medicare, auto, hogar y para tu negocio en el sur de Florida. Te explico cada opción en español o en inglés, y eliges con calma.',
      cta: 'Agenda tu cita',
      call: 'o llámame',
      seal: 'Hablamos tu idioma',
      photoAlt: 'Danaidy Silva, agente de seguros en Miami'
    },
    licensed: 'Agente licenciada en Florida',
    licenseNo: 'Lic.',
    coverage: {
      title: 'Coberturas para cada etapa',
      sub: 'Pasa el cursor o toca una columna para ver qué incluye cada seguro.',
      more: 'Ver detalles',
      book: 'Agenda tu cita'
    },
    how: {
      title: 'Tres pasos, sin presión',
      steps: [
        { n: 'Primero', title: 'Agenda en 2 minutos', text: 'Elige día y hora. Puede ser por teléfono, video o en persona.' },
        { n: 'Luego', title: 'Revisamos tu caso', text: 'Me cuentas qué necesitas y te muestro opciones claras.' },
        { n: 'Al final', title: 'Tú decides', text: 'Te ayudo con la solicitud y quedo disponible para lo que surja.' }
      ]
    },
    about: {
      quote: '“Mi trabajo es que entiendas tu seguro antes de firmarlo, no después.”',
      role: 'Agente de seguros',
      body: 'Ayudo a familias y negocios del sur de Florida a entender sus opciones y elegir con confianza, en español o en inglés. Comparo varias aseguradoras para que no tengas que hacerlo tú.',
      follow: 'En mis redes comparto consejos de seguros y fechas importantes.'
    },
    booking: {
      title: 'Reserva tu cita',
      sub: 'Una conversación para revisar tus opciones, por teléfono, video o en persona. Elige cuándo te viene bien y te confirmo.',
      day: 'Elige un día',
      time: 'Elige una hora',
      name: 'Nombre',
      phone: 'Teléfono',
      email: 'Correo',
      contactHint: 'Déjame tu teléfono o tu correo (al menos uno).',
      interest: '¿En qué te puedo ayudar?',
      interestAny: 'No estoy seguro / varios',
      message: 'Algo que deba saber (opcional)',
      submit: 'Solicitar cita',
      retry: 'Reintentar',
      sending: 'Enviando…',
      ok: '¡Listo! Recibí tu solicitud y te llamaré pronto para confirmar la cita.',
      err: 'No pudimos enviar tu solicitud. Tus datos siguen aquí: vuelve a intentarlo en un momento, o llámame al',
      errVerify: 'No pudimos verificar que eres una persona. Espera a que aparezca la casilla de verificación y vuelve a enviar.',
      errName: 'Escribe tu nombre (al menos 2 letras).',
      errContact: 'Déjame un teléfono o un correo para poder contactarte.',
      errEmail: 'Revisa el correo: parece incompleto.',
      privacy: 'Al enviar, aceptas que Danaidy Silva te contacte por llamada, mensaje de texto o WhatsApp sobre tu cita y tus opciones de seguro. No es una condición para comprar. Puedes pedir que no te contacte cuando quieras.',
      privacyLink: 'Política de privacidad',
      thanksTitle: '¡Gracias!',
      follow: 'Mientras te contacto, sígueme en redes:',
      thanksErrTitle: 'No se pudo enviar',
      back: 'Volver al formulario',
      home: 'Volver al inicio',
      or: '¿Prefieres escribirme?',
      waText: 'Hola Danaidy, quiero agendar una cita.',
      times: ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM']
    },
    footer: { area: 'Agente de seguros · Miami, FL', rights: 'Todos los derechos reservados.', privacy: 'Política de privacidad', notGov: 'No somos HealthCare.gov, Medicare ni una agencia del gobierno. Danaidy Silva es una agente de seguros independiente.' },
    service: {
      crumbs: 'Seguros',
      includes: 'Qué incluye',
      forWho: 'Para quién es',
      ctaTitle: '¿Hablamos de tu caso?',
      ctaText: 'Agenda una cita y revisamos tus opciones juntas, sin compromiso.',
      others: 'Otros seguros'
    }
  },
  en: {
    htmlLang: 'en',
    locale: 'en_US',
    role: 'Insurance Agent',
    nav: { services: 'Insurance', how: 'How it works', about: 'About', book: 'Book a call' },
    switchTo: 'Español',
    switchLabel: 'Ver en español',
    metaTitle: 'Danaidy Silva | Insurance Agent in Miami · Health, Life, Auto & More',
    metaDesc: 'Bilingual insurance agent in Miami. Health and Obamacare, life, Medicare, auto, home, commercial and dental insurance. Book a free call in English or Spanish.',
    hero: {
      lines: ['Protect what', 'matters most,', 'no fine print.'],
      sub: 'Health, life, Medicare, auto, home and business insurance in South Florida. I walk you through every option in English or Spanish, so you can choose with confidence.',
      cta: 'Book a call',
      call: 'or call me',
      seal: 'Se habla español',
      photoAlt: 'Danaidy Silva, insurance agent in Miami'
    },
    licensed: 'Licensed in Florida',
    licenseNo: 'Lic.',
    coverage: {
      title: 'Coverage for every stage',
      sub: 'Hover or tap a column to see what each policy includes.',
      more: 'See details',
      book: 'Book a call'
    },
    how: {
      title: 'Three steps, no pressure',
      steps: [
        { n: 'First', title: 'Book in 2 minutes', text: 'Pick a day and time. Phone, video or in person.' },
        { n: 'Then', title: 'We review your needs', text: 'Tell me what you need and I’ll show you clear options.' },
        { n: 'Finally', title: 'You decide', text: 'I help with the application and stay available afterwards.' }
      ]
    },
    about: {
      quote: '“My job is to make sure you understand your policy before you sign it, not after.”',
      role: 'Insurance agent',
      body: 'I help South Florida families and businesses understand their options and choose with confidence, in English or Spanish. I compare several carriers so you don’t have to.',
      follow: 'On social media I share insurance tips and key dates.'
    },
    booking: {
      title: 'Book your call',
      sub: 'A conversation to review your options by phone, video or in person. Pick a time that works for you and I’ll confirm.',
      day: 'Pick a day',
      time: 'Pick a time',
      name: 'Name',
      phone: 'Phone',
      email: 'Email',
      contactHint: 'Leave your phone or email (at least one).',
      interest: 'What can I help you with?',
      interestAny: 'Not sure / several',
      message: 'Anything I should know (optional)',
      submit: 'Request appointment',
      retry: 'Try again',
      sending: 'Sending…',
      ok: 'All set! I got your request and I’ll call you soon to confirm the appointment.',
      err: 'We couldn’t send your request. Your details are still here: try again in a moment, or call me at',
      errVerify: 'We couldn’t verify you’re a person. Wait for the verification box to appear and send again.',
      errName: 'Enter your name (at least 2 letters).',
      errContact: 'Leave a phone number or an email so I can reach you.',
      errEmail: 'Check the email: it looks incomplete.',
      privacy: 'By submitting, you agree that Danaidy Silva may contact you by phone call, text message or WhatsApp about your appointment and insurance options. This is not a condition of purchase. You can ask her to stop at any time.',
      privacyLink: 'Privacy Policy',
      thanksTitle: 'Thank you!',
      follow: 'While you wait for my call, follow me:',
      thanksErrTitle: 'Couldn’t send',
      back: 'Back to the form',
      home: 'Back to home',
      or: 'Prefer to message me?',
      waText: 'Hi Danaidy, I’d like to book an appointment.',
      times: ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM']
    },
    footer: { area: 'Insurance Agent · Miami, FL', rights: 'All rights reserved.', privacy: 'Privacy Policy', notGov: 'We are not HealthCare.gov, Medicare or a government agency. Danaidy Silva is an independent insurance agent.' },
    service: {
      crumbs: 'Insurance',
      includes: 'What’s included',
      forWho: 'Who it’s for',
      ctaTitle: 'Want to talk about your case?',
      ctaText: 'Book a call and we’ll review your options together, no obligation.',
      others: 'Other insurance'
    }
  }
} as const;
