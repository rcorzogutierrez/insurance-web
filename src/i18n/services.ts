export type Lang = 'es' | 'en';

export interface ServiceCopy {
  slug: string;
  name: string;
  short: string;
  tags: string[];
  h1: string;
  metaTitle: string;
  metaDesc: string;
  intro: string;
  includes: { title: string; text: string }[];
  forWho: string[];
}

export interface Service {
  id: string;
  icon: string;
  es: ServiceCopy;
  en: ServiceCopy;
}

export const services: Service[] = [
  {
    id: 'health',
    icon: 'M12 21s-7-4.4-9.3-9A5.3 5.3 0 0 1 12 6.2 5.3 5.3 0 0 1 21.3 12C19 16.6 12 21 12 21z',
    es: {
      slug: 'salud',
      name: 'Salud',
      short: 'Planes del Mercado (ACA / Obamacare) para ti y tu familia, con ayuda para ver si calificas a subsidios.',
      tags: ['Planes del Mercado', 'Subsidios', 'Inscripción especial'],
      h1: 'Seguro de salud y Obamacare en Miami',
      metaTitle: 'Seguro de salud y Obamacare en Miami | Danaidy Silva',
      metaDesc: 'Agente de seguros en Miami que te ayuda a elegir un plan de salud del Mercado (ACA / Obamacare) y a revisar si calificas a subsidios. Atención en español e inglés.',
      intro: 'Elegir un plan de salud no debería ser un dolor de cabeza. Reviso contigo los planes del Mercado disponibles en tu condado, te explico deducibles, copagos y redes de médicos, y vemos si calificas a ayuda para pagar la prima.',
      includes: [
        { title: 'Planes del Mercado (ACA)', text: 'Comparamos los planes disponibles según tu código postal, tus médicos y tus medicinas.' },
        { title: 'Revisión de subsidios', text: 'Revisamos tus ingresos estimados para saber si calificas a créditos fiscales que bajan tu prima.' },
        { title: 'Inscripción abierta y especial', text: 'Te ayudo durante la inscripción abierta y cuando un cambio de vida te da un periodo especial.' }
      ],
      forWho: ['Personas y familias sin seguro por el trabajo', 'Trabajadores por cuenta propia', 'Quienes perdieron su cobertura o cambiaron de empleo']
    },
    en: {
      slug: 'health',
      name: 'Health',
      short: 'Marketplace plans (ACA / Obamacare) for you and your family, with help checking if you qualify for subsidies.',
      tags: ['Marketplace plans', 'Subsidies', 'Special enrollment'],
      h1: 'Health insurance and Obamacare in Miami',
      metaTitle: 'Health Insurance & Obamacare in Miami | Danaidy Silva',
      metaDesc: 'Miami insurance agent who helps you choose a Marketplace (ACA / Obamacare) health plan and check whether you qualify for subsidies. Service in English and Spanish.',
      intro: 'Choosing a health plan shouldn’t be a headache. I review the Marketplace plans available in your county with you, explain deductibles, copays and doctor networks, and check whether you qualify for help paying your premium.',
      includes: [
        { title: 'Marketplace (ACA) plans', text: 'We compare available plans by ZIP code, your doctors and your prescriptions.' },
        { title: 'Subsidy review', text: 'We look at your estimated income to see if you qualify for tax credits that lower your premium.' },
        { title: 'Open and special enrollment', text: 'I help during open enrollment and when a life change gives you a special enrollment period.' }
      ],
      forWho: ['Individuals and families without employer coverage', 'Self-employed workers', 'People who lost coverage or changed jobs']
    }
  },
  {
    id: 'life',
    icon: 'M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z',
    es: {
      slug: 'vida',
      name: 'Vida',
      short: 'Que tu familia quede protegida pase lo que pase, con un plan que se ajuste a tu presupuesto.',
      tags: ['A término', 'Permanente', 'Protección de hipoteca'],
      h1: 'Seguro de vida en Miami',
      metaTitle: 'Seguro de vida en Miami | Danaidy Silva, agente de seguros',
      metaDesc: 'Seguro de vida a término y permanente en Miami. Te ayudo a calcular cuánta cobertura necesita tu familia y a comparar aseguradoras, en español o inglés.',
      intro: 'Un seguro de vida es la forma más directa de que tu familia quede tranquila si faltas. Calculamos juntas cuánta cobertura necesitas según tus deudas, tus gastos y tus hijos, y comparamos opciones que encajen en tu presupuesto.',
      includes: [
        { title: 'Vida a término', text: 'Cobertura por un número de años, normalmente la opción más económica.' },
        { title: 'Vida permanente', text: 'Cobertura de por vida que además puede acumular valor en efectivo.' },
        { title: 'Protección de hipoteca', text: 'Una póliza pensada para que tu familia pueda quedarse en la casa.' }
      ],
      forWho: ['Padres y madres con hijos', 'Personas con hipoteca o deudas', 'Dueños de negocio que quieren proteger a sus socios o familia']
    },
    en: {
      slug: 'life',
      name: 'Life',
      short: 'Keep your family protected no matter what, with a plan that fits your budget.',
      tags: ['Term', 'Permanent', 'Mortgage protection'],
      h1: 'Life insurance in Miami',
      metaTitle: 'Life Insurance in Miami | Danaidy Silva, Insurance Agent',
      metaDesc: 'Term and permanent life insurance in Miami. I help you figure out how much coverage your family needs and compare carriers, in English or Spanish.',
      intro: 'Life insurance is the most direct way to make sure your family is taken care of if you’re gone. Together we work out how much coverage you need based on your debts, expenses and children, and compare options that fit your budget.',
      includes: [
        { title: 'Term life', text: 'Coverage for a set number of years, usually the most affordable option.' },
        { title: 'Permanent life', text: 'Lifelong coverage that can also build cash value.' },
        { title: 'Mortgage protection', text: 'A policy designed so your family can stay in the home.' }
      ],
      forWho: ['Parents with children', 'People with a mortgage or debts', 'Business owners protecting partners or family']
    }
  },
  {
    id: 'medicare',
    icon: 'M4 12h4l2-5 4 10 2-5h4',
    es: {
      slug: 'medicare',
      name: 'Medicare',
      short: 'Te explico tus opciones sin enredos y te acompaño en cada periodo de inscripción.',
      tags: ['Advantage', 'Suplementos', 'Parte D'],
      h1: 'Planes de Medicare en Miami',
      metaTitle: 'Medicare en Miami: Advantage, Suplementos y Parte D | Danaidy Silva',
      metaDesc: 'Asesoría de Medicare en español en Miami: Medicare Advantage, Suplementos (Medigap) y Parte D. Te explico tus opciones y te acompaño en la inscripción.',
      intro: 'Cumplir 65 trae muchas cartas y muchas siglas. Te explico en palabras sencillas cómo funcionan las partes de Medicare, revisamos tus médicos y medicinas, y elegimos el plan que mejor encaja contigo.',
      includes: [
        { title: 'Medicare Advantage (Parte C)', text: 'Planes que combinan hospital, médico y a menudo medicinas en un solo plan.' },
        { title: 'Suplementos (Medigap)', text: 'Pólizas que ayudan a cubrir los gastos que Medicare Original no paga.' },
        { title: 'Parte D', text: 'Planes de medicinas recetadas, revisados según lo que tomas.' }
      ],
      forWho: ['Personas que cumplen 65 pronto', 'Quienes ya tienen Medicare y quieren revisar su plan', 'Familiares que ayudan a sus padres a decidir']
    },
    en: {
      slug: 'medicare',
      name: 'Medicare',
      short: 'I explain your options plainly and guide you through every enrollment period.',
      tags: ['Advantage', 'Supplements', 'Part D'],
      h1: 'Medicare plans in Miami',
      metaTitle: 'Medicare in Miami: Advantage, Supplements & Part D | Danaidy Silva',
      metaDesc: 'Bilingual Medicare guidance in Miami: Medicare Advantage, Supplements (Medigap) and Part D. I explain your options and help you enroll.',
      intro: 'Turning 65 brings a lot of mail and a lot of acronyms. I explain how the parts of Medicare work in plain language, we review your doctors and prescriptions, and we choose the plan that fits you best.',
      includes: [
        { title: 'Medicare Advantage (Part C)', text: 'Plans that bundle hospital, doctor and often drug coverage into one plan.' },
        { title: 'Supplements (Medigap)', text: 'Policies that help cover costs Original Medicare doesn’t pay.' },
        { title: 'Part D', text: 'Prescription drug plans, reviewed against what you take.' }
      ],
      forWho: ['People turning 65 soon', 'Current Medicare members reviewing their plan', 'Family members helping parents decide']
    }
  },
  {
    id: 'auto',
    icon: 'M3 17v-4l2-5h14l2 5v4zM3 17v3h3v-3M18 17v3h3v-3M7 13.5h.01M17 13.5h.01',
    es: {
      slug: 'auto',
      name: 'Auto',
      short: 'Desde lo que exige Florida hasta protección completa, comparando aseguradoras por ti.',
      tags: ['PIP y PDL', 'Cobertura completa', 'Conductores jóvenes'],
      h1: 'Seguro de auto en Miami',
      metaTitle: 'Seguro de auto en Miami | Danaidy Silva, agente de seguros',
      metaDesc: 'Seguro de carro en Miami: desde la cobertura mínima que exige Florida (PIP y PDL) hasta cobertura completa. Comparo aseguradoras por ti, en español o inglés.',
      intro: 'En Florida todo carro registrado necesita seguro. Te explico qué cubre cada parte de la póliza, comparo varias aseguradoras y buscamos el balance entre buena protección y un precio que puedas pagar.',
      includes: [
        { title: 'PIP y daños a la propiedad (PDL)', text: 'La cobertura base que exige Florida para registrar tu vehículo.' },
        { title: 'Cobertura completa', text: 'Colisión y comprensiva para proteger tu propio carro.' },
        { title: 'Conductores jóvenes', text: 'Opciones para añadir a tus hijos a la póliza sin sorpresas.' }
      ],
      forWho: ['Quienes compran o financian un carro', 'Familias con conductores jóvenes', 'Quien quiere bajar lo que paga hoy']
    },
    en: {
      slug: 'auto',
      name: 'Auto',
      short: 'From Florida’s required minimums to full protection, comparing carriers for you.',
      tags: ['PIP & PDL', 'Full coverage', 'Young drivers'],
      h1: 'Auto insurance in Miami',
      metaTitle: 'Auto Insurance in Miami | Danaidy Silva, Insurance Agent',
      metaDesc: 'Car insurance in Miami: from Florida’s required minimum coverage (PIP and PDL) to full coverage. I compare carriers for you, in English or Spanish.',
      intro: 'In Florida every registered car needs insurance. I explain what each part of the policy covers, compare several carriers, and we find the balance between good protection and a price you can afford.',
      includes: [
        { title: 'PIP & property damage (PDL)', text: 'The base coverage Florida requires to register your vehicle.' },
        { title: 'Full coverage', text: 'Collision and comprehensive to protect your own car.' },
        { title: 'Young drivers', text: 'Options to add your kids to the policy without surprises.' }
      ],
      forWho: ['Anyone buying or financing a car', 'Families with young drivers', 'Anyone who wants to lower what they pay now']
    }
  },
  {
    id: 'home',
    icon: 'M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-6h4v6',
    es: {
      slug: 'hogar',
      name: 'Hogar',
      short: 'Tu casa, condominio o alquiler, con atención especial a la temporada de huracanes.',
      tags: ['Dueños de casa', 'Inquilinos', 'Condominios'],
      h1: 'Seguro de hogar en Miami',
      metaTitle: 'Seguro de casa, condominio e inquilinos en Miami | Danaidy Silva',
      metaDesc: 'Seguro de hogar en Miami para casas, condominios e inquilinos. Revisamos tu cobertura pensando en la temporada de huracanes. Atención en español e inglés.',
      intro: 'En el sur de Florida, el seguro de la casa merece una revisión cuidadosa. Vemos qué cubre tu póliza, cómo funcionan los deducibles por huracán y qué opciones tienes según si eres dueño, tienes condominio o alquilas.',
      includes: [
        { title: 'Dueños de casa', text: 'Protección para la estructura, tus pertenencias y tu responsabilidad.' },
        { title: 'Inquilinos', text: 'Cubre tus cosas y tu responsabilidad cuando alquilas.' },
        { title: 'Condominios', text: 'Lo que la póliza del edificio no cubre dentro de tu unidad.' }
      ],
      forWho: ['Quienes compran casa', 'Dueños de condominio', 'Inquilinos que quieren proteger sus cosas']
    },
    en: {
      slug: 'home',
      name: 'Home',
      short: 'Your house, condo or rental, with extra care for hurricane season.',
      tags: ['Homeowners', 'Renters', 'Condos'],
      h1: 'Home insurance in Miami',
      metaTitle: 'Home, Condo & Renters Insurance in Miami | Danaidy Silva',
      metaDesc: 'Home insurance in Miami for houses, condos and renters. We review your coverage with hurricane season in mind. Service in English and Spanish.',
      intro: 'In South Florida, home insurance deserves a careful review. We look at what your policy covers, how hurricane deductibles work and which options fit whether you own a house, a condo or rent.',
      includes: [
        { title: 'Homeowners', text: 'Protection for the structure, your belongings and your liability.' },
        { title: 'Renters', text: 'Covers your belongings and liability when you rent.' },
        { title: 'Condos', text: 'What the building’s master policy doesn’t cover inside your unit.' }
      ],
      forWho: ['Home buyers', 'Condo owners', 'Renters who want to protect their belongings']
    }
  },
  {
    id: 'commercial',
    icon: 'M4 21V9h16v12zM9 9V5h6v4M4 14h16',
    es: {
      slug: 'comercial',
      name: 'Comercial',
      short: 'Seguros para que tu negocio siga funcionando aunque algo salga mal.',
      tags: ['Responsabilidad general', 'Auto comercial', 'Compensación laboral'],
      h1: 'Seguros comerciales en Miami',
      metaTitle: 'Seguros comerciales para negocios en Miami | Danaidy Silva',
      metaDesc: 'Seguros para negocios en Miami: responsabilidad general, auto comercial y compensación laboral. Te ayudo a proteger tu empresa, en español o inglés.',
      intro: 'Un reclamo o un accidente no tiene por qué cerrar tu negocio. Revisamos los riesgos de tu actividad, lo que te piden tus clientes o contratos, y armamos la cobertura que necesitas.',
      includes: [
        { title: 'Responsabilidad general', text: 'Protección ante reclamos de terceros por daños o lesiones.' },
        { title: 'Auto comercial', text: 'Cobertura para los vehículos que usa tu negocio.' },
        { title: 'Compensación laboral', text: 'Cobertura para tus empleados si se lesionan trabajando.' }
      ],
      forWho: ['Pequeños negocios y emprendedores', 'Contratistas y trabajos de construcción', 'Empresas con vehículos o empleados']
    },
    en: {
      slug: 'commercial',
      name: 'Commercial',
      short: 'Coverage that keeps your business running even when something goes wrong.',
      tags: ['General liability', 'Commercial auto', 'Workers’ comp'],
      h1: 'Commercial insurance in Miami',
      metaTitle: 'Commercial Business Insurance in Miami | Danaidy Silva',
      metaDesc: 'Business insurance in Miami: general liability, commercial auto and workers’ compensation. I help you protect your company, in English or Spanish.',
      intro: 'A claim or an accident shouldn’t shut your business down. We review the risks of your line of work and what your clients or contracts require, and put together the coverage you need.',
      includes: [
        { title: 'General liability', text: 'Protection against third-party claims for damage or injury.' },
        { title: 'Commercial auto', text: 'Coverage for the vehicles your business uses.' },
        { title: 'Workers’ compensation', text: 'Coverage for your employees if they’re hurt on the job.' }
      ],
      forWho: ['Small businesses and entrepreneurs', 'Contractors and construction trades', 'Companies with vehicles or employees']
    }
  },
  {
    id: 'dental',
    icon: 'M7 4c-2 0-3 2-3 4 0 5 3 12 5 12 1.5 0 1.5-5 3-5s1.5 5 3 5c2 0 5-7 5-12 0-2-1-4-3-4-2 0-3 1-5 1S9 4 7 4z',
    es: {
      slug: 'dental-vision',
      name: 'Dental y visión',
      short: 'Planes sencillos y económicos para chequeos, limpiezas y lentes.',
      tags: ['Dental', 'Visión', 'Familiares'],
      h1: 'Seguro dental y de visión en Miami',
      metaTitle: 'Seguro dental y de visión en Miami | Danaidy Silva',
      metaDesc: 'Planes dentales y de visión en Miami para ti y tu familia: chequeos, limpiezas, exámenes de la vista y lentes. Atención en español e inglés.',
      intro: 'Muchos planes de salud no incluyen dientes ni ojos. Te ayudo a encontrar un plan dental o de visión sencillo y económico para que los chequeos de toda la familia no salgan del bolsillo.',
      includes: [
        { title: 'Dental', text: 'Limpiezas, chequeos y ayuda con tratamientos según el plan.' },
        { title: 'Visión', text: 'Exámenes de la vista y ayuda para lentes o espejuelos.' },
        { title: 'Planes familiares', text: 'Opciones para incluir a toda la familia en un solo plan.' }
      ],
      forWho: ['Familias con niños', 'Quienes tienen salud pero no dental', 'Personas que usan lentes']
    },
    en: {
      slug: 'dental-vision',
      name: 'Dental & vision',
      short: 'Simple, affordable plans for checkups, cleanings and glasses.',
      tags: ['Dental', 'Vision', 'Family plans'],
      h1: 'Dental and vision insurance in Miami',
      metaTitle: 'Dental & Vision Insurance in Miami | Danaidy Silva',
      metaDesc: 'Dental and vision plans in Miami for you and your family: checkups, cleanings, eye exams and glasses. Service in English and Spanish.',
      intro: 'Many health plans don’t include teeth or eyes. I help you find a simple, affordable dental or vision plan so the whole family’s checkups don’t come out of pocket.',
      includes: [
        { title: 'Dental', text: 'Cleanings, checkups and help with treatments depending on the plan.' },
        { title: 'Vision', text: 'Eye exams and help paying for glasses or contacts.' },
        { title: 'Family plans', text: 'Options to cover the whole family under one plan.' }
      ],
      forWho: ['Families with children', 'People with health coverage but no dental', 'Anyone who wears glasses']
    }
  }
];

export const serviceBase: Record<Lang, string> = { es: '/seguros/', en: '/en/insurance/' };
export const serviceUrl = (s: Service, lang: Lang) => `${serviceBase[lang]}${s[lang].slug}/`;
