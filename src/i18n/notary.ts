// Página de Notary Public.
// OJO (ley de Florida 117.05): en publicidad en español NO se puede usar "notario", "notario público"
// ni traducir "Notary Public" literalmente, y hay que mostrar el aviso de que no es abogada
// en inglés y en español. Por eso el título se queda en inglés en las dos versiones.
import type { Lang } from './services';

export const notaryPath: Record<Lang, string> = { es: '/notary-public/', en: '/en/notary-public/' };
export const notaryInterest = { id: 'notary', name: 'Notary Public' };

/** Aviso obligatorio: siempre en los dos idiomas, en cualquier versión de la página. */
export const notaryDisclaimer = {
  // Texto exacto de la ley (s. 117.05(10), F.S.)
  en: 'I AM NOT AN ATTORNEY LICENSED TO PRACTICE LAW IN THE STATE OF FLORIDA, AND I MAY NOT GIVE LEGAL ADVICE OR ACCEPT FEES FOR LEGAL ADVICE.',
  es: 'NO SOY ABOGADA AUTORIZADA PARA EJERCER LA LEY EN EL ESTADO DE FLORIDA, Y NO PUEDO DAR CONSEJOS LEGALES NI ACEPTAR PAGOS POR CONSEJOS LEGALES.'
};

export const notaryCopy = {
  es: {
    metaTitle: 'Notary Public en Miami, a domicilio | Danaidy Silva',
    metaDesc: 'Notary Public en Miami: notarizo firmas, declaraciones juradas, poderes, contratos y permisos de viaje. Voy a tu casa u oficina, con cita. Te atiendo en español o en inglés.',
    crumbs: 'Notary Public',
    h1: 'Notary Public en Miami, en tu casa o en la oficina',
    intro: 'Notarizo tus documentos con cita, en horario de oficina. Si te queda más cómodo, voy a tu casa o a tu negocio. Te atiendo en español o en inglés.',
    cta: 'Agenda tu cita',
    whatTitle: 'Qué puedo notarizar',
    what: [
      { title: 'Firmas y declaraciones juradas', text: 'Reconocimiento de firmas (acknowledgments) y juramentos (jurats) en cartas, formularios y declaraciones.' },
      { title: 'Poderes', text: 'Notarizo la firma de tu poder (power of attorney) una vez que el documento esté listo.' },
      { title: 'Permisos de viaje para menores', text: 'Cartas de autorización para que tus hijos viajen con otro adulto o sin uno de los padres.' },
      { title: 'Contratos y documentos de negocio', text: 'Contratos, acuerdos y documentos de autos, préstamos o propiedad que piden firma notarizada.' },
      { title: 'Copias certificadas', text: 'Copias certificadas de documentos que no son registros públicos, como un diploma o un contrato.' }
    ],
    howTitle: 'Cómo funciona',
    how: [
      'A domicilio: voy a tu casa, oficina o negocio. El traslado se cobra aparte y te digo el precio antes de la cita.',
      'En la oficina: en horario de oficina, siempre con cita.',
      'Precio: máximo $10 por cada notarización, como manda la ley de Florida.',
      'Trae tu identificación con foto vigente y el documento sin firmar.'
    ],
    faqTitle: 'Preguntas frecuentes',
    faq: [
      { q: '¿Qué tengo que llevar?', a: 'Una identificación con foto vigente (licencia de conducir, ID de Florida o pasaporte) y el documento completo, sin firmar. Todas las personas que firman tienen que estar presentes.' },
      { q: '¿Cuánto cuesta?', a: 'Hasta $10 por cada notarización, que es el máximo que permite la ley de Florida. Si voy a tu casa u oficina, el traslado se cobra aparte y lo acordamos antes de la cita.' },
      { q: '¿Me puedes decir qué documento necesito o ayudarme a redactarlo?', a: 'No. No soy abogada, así que no puedo darte consejos legales ni preparar documentos legales. Para eso necesitas un abogado. Yo notarizo tu firma cuando el documento ya está listo.' },
      { q: '¿Haces apostillas o trámites de inmigración?', a: 'No. Las apostillas las emite el Departamento de Estado de Florida, y los trámites de inmigración los lleva un abogado o un representante acreditado.' }
    ],
    disclaimerTitle: 'Aviso legal'
  },
  en: {
    metaTitle: 'Mobile Notary Public in Miami | Danaidy Silva',
    metaDesc: 'Notary Public in Miami: signatures, affidavits, powers of attorney, contracts and travel consent letters. I come to your home or office, by appointment. English and Spanish.',
    crumbs: 'Notary Public',
    h1: 'Notary Public in Miami, at your place or mine',
    intro: 'I notarize your documents by appointment during office hours. If it is easier for you, I come to your home or business. Service in English or Spanish.',
    cta: 'Book an appointment',
    whatTitle: 'What I can notarize',
    what: [
      { title: 'Signatures and sworn statements', text: 'Acknowledgments and jurats for letters, forms and affidavits.' },
      { title: 'Powers of attorney', text: 'I notarize the signature on your power of attorney once the document is ready.' },
      { title: 'Travel consent for minors', text: 'Consent letters so your children can travel with another adult or without one of their parents.' },
      { title: 'Contracts and business documents', text: 'Contracts, agreements and auto, loan or property documents that need a notarized signature.' },
      { title: 'Certified copies', text: 'Certified copies of documents that are not public records, such as a diploma or a contract.' }
    ],
    howTitle: 'How it works',
    how: [
      'Mobile: I come to your home, office or business. Travel is charged separately and I quote it before the appointment.',
      'At the office: during office hours, always by appointment.',
      'Price: up to $10 per notarization, as set by Florida law.',
      'Bring a valid photo ID and the unsigned document.'
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      { q: 'What do I need to bring?', a: 'A valid photo ID (driver license, Florida ID or passport) and the complete, unsigned document. Everyone who signs must be present.' },
      { q: 'How much does it cost?', a: 'Up to $10 per notarization, the maximum allowed by Florida law. For mobile appointments, travel is charged separately and agreed before the appointment.' },
      { q: 'Can you tell me which document I need or help me write it?', a: 'No. I am not an attorney, so I cannot give legal advice or prepare legal documents. For that you need a lawyer. I notarize your signature once the document is ready.' },
      { q: 'Do you do apostilles or immigration paperwork?', a: 'No. Apostilles are issued by the Florida Department of State, and immigration matters are handled by an attorney or an accredited representative.' }
    ],
    disclaimerTitle: 'Legal notice'
  }
} as const;
