// Política de privacidad (ES/EN). Al cambiarla, actualiza `updated`.
// Revisada por un humano antes de publicarse; no es asesoría legal.
import type { Lang } from './services';
import { site } from '../config/site';

export const privacyPath: Record<Lang, string> = { es: '/privacidad/', en: '/en/privacy/' };

const updated = { es: '5 de diciembre de 2026', en: 'December 5, 2026' };

type Section = { h: string; p: string[] };

export const privacy: Record<Lang, { metaTitle: string; metaDesc: string; h1: string; updated: string; intro: string; sections: Section[] }> = {
  es: {
    metaTitle: 'Política de privacidad | Danaidy Silva',
    metaDesc: 'Cómo Danaidy Silva, agente de seguros en Miami, recoge, usa y protege los datos que compartes en danaidysilva.com.',
    h1: 'Política de privacidad',
    updated: `Última actualización: ${updated.es}`,
    intro: `Esta página explica qué datos recojo en danaidysilva.com, para qué los uso y qué puedes hacer con ellos. Soy Danaidy Silva, agente de seguros licenciada en Florida, en Miami. Si tienes cualquier pregunta, escríbeme a ${site.email} o llámame al ${site.phoneDisplay}.`,
    sections: [
      { h: 'Qué datos recojo', p: [
        'Cuando llenas el formulario de citas: tu nombre, teléfono, correo, el seguro que te interesa, el día y la hora que prefieres, tu mensaje y el idioma de la página. También guardo desde qué página enviaste el formulario y, si llegaste por un enlace de Google, Facebook, Instagram o mi tarjeta, de cuál vino.',
        'Al visitar la web: la verificación antirrobots de Cloudflare (Turnstile) revisa datos técnicos de tu navegador y tu dirección IP para confirmar que eres una persona. Además uso estadísticas de visitas de Cloudflare que no usan cookies ni te identifican.'
      ] },
      { h: 'Para qué los uso', p: [
        'Para contactarte sobre la cita que pediste, explicarte tus opciones y preparar las cotizaciones o solicitudes que me pidas. También para saber qué partes de la web funcionan mejor.',
        'No vendo ni alquilo tus datos, y no los uso para publicidad de otras empresas.'
      ] },
      { h: 'Cómo te contacto', p: [
        'Puedo contactarte por llamada, mensaje de texto, WhatsApp o correo sobre tu solicitud. Pedir una cita no te obliga a comprar nada. Si no quieres que te contacte, respóndeme "STOP" o escríbeme y dejo de hacerlo.'
      ] },
      { h: 'Con quién se comparten', p: [
        'Con los servicios que hacen funcionar la web y mi sistema de clientes (Cloudflare y Google Cloud), que solo los guardan y procesan por encargo mío.',
        'Con una aseguradora, solo cuando tú me pides una cotización, una solicitud o una inscripción con ella.',
        'Con autoridades, solo si la ley me lo exige.'
      ] },
      { h: 'Cuánto tiempo los guardo', p: [
        'Mientras haga falta para atenderte y durante el tiempo que la ley exige a los agentes de seguros guardar sus registros. Cuando no exista esa obligación, puedes pedirme que los borre.'
      ] },
      { h: 'Tus opciones', p: [
        `Puedes pedirme ver los datos que tengo tuyos, corregirlos o borrarlos. Escríbeme a ${site.email} o llámame al ${site.phoneDisplay} y te respondo lo antes posible.`
      ] },
      { h: 'Seguridad', p: [
        'La web usa conexión cifrada (HTTPS) y el acceso a tus datos está restringido. Ningún sistema es perfecto, pero cuido tu información como cuidaría la mía.'
      ] },
      { h: 'Datos de tu póliza', p: [
        'La información que compartes al contratar un seguro está protegida además por las leyes de privacidad de seguros, como la ley federal Gramm-Leach-Bliley. La aseguradora te entrega su propio aviso de privacidad al emitir tu póliza.'
      ] },
      { h: 'Otros puntos', p: [
        'Esta web no está dirigida a menores de 18 años y no recojo sus datos a sabiendas.',
        'La web no te sigue entre otros sitios, así que funciona igual tengas o no activada la señal "Do Not Track" de tu navegador.',
        'No soy HealthCare.gov, Medicare ni una agencia del gobierno. Soy una agente de seguros independiente.',
        'Si cambio esta política, publicaré aquí la nueva versión con su fecha.'
      ] }
    ]
  },
  en: {
    metaTitle: 'Privacy Policy | Danaidy Silva',
    metaDesc: 'How Danaidy Silva, insurance agent in Miami, collects, uses and protects the information you share on danaidysilva.com.',
    h1: 'Privacy Policy',
    updated: `Last updated: ${updated.en}`,
    intro: `This page explains what information I collect on danaidysilva.com, how I use it and what you can do about it. I'm Danaidy Silva, a Florida-licensed insurance agent based in Miami. If you have any questions, email me at ${site.email} or call ${site.phoneDisplay}.`,
    sections: [
      { h: 'What I collect', p: [
        'When you fill out the appointment form: your name, phone, email, the insurance you are interested in, your preferred day and time, your message and the page language. I also keep the page you sent the form from and, if you arrived through a Google, Facebook, Instagram or business-card link, which one.',
        'When you visit the site: Cloudflare\'s anti-bot check (Turnstile) reviews technical data from your browser and your IP address to confirm you are a person. I also use Cloudflare visit statistics, which do not use cookies or identify you.'
      ] },
      { h: 'How I use it', p: [
        'To contact you about the appointment you requested, explain your options and prepare the quotes or applications you ask for. Also to understand which parts of the site work best.',
        'I do not sell or rent your information, and I do not use it for other companies\' advertising.'
      ] },
      { h: 'How I contact you', p: [
        'I may contact you by phone call, text message, WhatsApp or email about your request. Requesting an appointment does not require you to buy anything. If you don\'t want me to contact you, reply "STOP" or let me know and I will stop.'
      ] },
      { h: 'Who I share it with', p: [
        'With the services that run the website and my client system (Cloudflare and Google Cloud), which only store and process it on my behalf.',
        'With an insurance company, only when you ask me for a quote, an application or an enrollment with them.',
        'With authorities, only if the law requires it.'
      ] },
      { h: 'How long I keep it', p: [
        'For as long as needed to help you and for the time insurance agents are legally required to keep records. Once that obligation no longer applies, you can ask me to delete it.'
      ] },
      { h: 'Your choices', p: [
        `You can ask to see, correct or delete the information I have about you. Email ${site.email} or call ${site.phoneDisplay} and I will reply as soon as possible.`
      ] },
      { h: 'Security', p: [
        'The site uses an encrypted connection (HTTPS) and access to your information is restricted. No system is perfect, but I protect your information as I would my own.'
      ] },
      { h: 'Your policy information', p: [
        'Information you share when buying a policy is also protected by insurance privacy laws, such as the federal Gramm-Leach-Bliley Act. The insurance company gives you its own privacy notice when it issues your policy.'
      ] },
      { h: 'Other points', p: [
        'This site is not directed to anyone under 18, and I do not knowingly collect their information.',
        'The site does not track you across other websites, so it works the same whether or not your browser sends a "Do Not Track" signal.',
        'I am not HealthCare.gov, Medicare or a government agency. I am an independent insurance agent.',
        'If I change this policy, I will post the new version here with its date.'
      ] }
    ]
  }
};
