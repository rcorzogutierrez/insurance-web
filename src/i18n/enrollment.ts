import { enrollment as E, longDate as d } from '../config/enrollment';
import type { Lang } from './services';

const a = E.aca;
const m = E.medicare;

export const enrollmentCopy = (lang: Lang) => (lang === 'es' ? es : en);

const es = {
  metaTitle: `Inscripción abierta ${a.planYear} en Miami: Obamacare y Medicare | Danaidy Silva`,
  metaDesc: `Fechas de la inscripción abierta ${a.planYear} en Florida: Obamacare hasta el ${d(a.end, 'es')} (cobertura el 1 de enero si te inscribes antes del ${d(a.janFirstDeadline, 'es')}) y Medicare hasta el ${d(m.end, 'es')}. Te ayudo en español.`,
  crumbs: 'Inscripción abierta',
  h1: `Inscripción abierta ${a.planYear}: no dejes pasar las fechas`,
  intro: 'Una vez al año puedes elegir o cambiar tu seguro médico del Mercado (Obamacare) y tu plan de Medicare. Fuera de estas fechas solo puedes hacerlo si tienes un cambio de vida. Te explico tus opciones y te ayudo a inscribirte, en español o en inglés.',
  cta: 'Agenda tu cita',
  datesTitle: 'Fechas clave',
  dates: [
    { tag: 'Obamacare', title: `Hasta el ${d(a.janFirstDeadline, 'es')}`, text: `Inscríbete antes de esta fecha y tu seguro empieza el 1 de enero de ${a.planYear}.` },
    { tag: 'Obamacare', title: `Hasta el ${d(a.end, 'es', true)}`, text: 'Último día de la inscripción abierta. La cobertura empieza el 1 de febrero.' },
    { tag: 'Medicare', title: `Del ${d(m.start, 'es')} al ${d(m.end, 'es')}`, text: `Periodo anual para cambiar de plan Medicare Advantage o Parte D. Los cambios rigen desde el 1 de enero de ${m.planYear}.` }
  ],
  bringTitle: 'Qué tener a mano para la cita',
  bring: [
    'Nombres y fechas de nacimiento de quienes van en el plan',
    'Un estimado de los ingresos del hogar para el año que viene',
    'Tus médicos y las medicinas que tomas',
    'Tu carta o tarjeta del plan actual, si ya tienes uno'
  ],
  faqTitle: 'Preguntas frecuentes',
  faq: [
    { q: '¿Qué pasa si se me pasa la fecha?', a: 'Fuera de la inscripción abierta solo puedes inscribirte o cambiar de plan si tienes un periodo especial, por ejemplo al perder tu seguro del trabajo, mudarte, casarte o tener un bebé. Escríbeme y revisamos si calificas.' },
    { q: '¿Tengo que renovar si ya tengo Obamacare?', a: 'Muchos planes se renuevan solos, pero los precios, la ayuda para pagar la prima y los médicos de la red cambian cada año. Vale la pena revisarlo cada temporada para no pagar de más.' },
    { q: '¿Y si ya tengo Medicare Advantage?', a: `Del ${d(m.start, 'es')} al ${d(m.end, 'es')} puedes cambiar de plan. Además, del 1 de enero al 31 de marzo puedes cambiar una vez de plan Advantage o volver a Medicare Original.` },
    { q: '¿Cuánto cuesta la cita contigo?', a: 'La cita es gratis y sin compromiso. Comparo planes de varias aseguradoras y te explico las diferencias para que tú decidas.' }
  ]
};

const en: typeof es = {
  metaTitle: `${a.planYear} Open Enrollment in Miami: Obamacare & Medicare | Danaidy Silva`,
  metaDesc: `${a.planYear} open enrollment dates in Florida: Obamacare through ${d(a.end, 'en')} (coverage January 1 if you enroll by ${d(a.janFirstDeadline, 'en')}) and Medicare through ${d(m.end, 'en')}. Bilingual help.`,
  crumbs: 'Open enrollment',
  h1: `${a.planYear} open enrollment: don’t miss the dates`,
  intro: 'Once a year you can choose or change your Marketplace (Obamacare) health plan and your Medicare plan. Outside these dates you can only do it after a qualifying life event. I explain your options and help you enroll, in English or Spanish.',
  cta: 'Book a call',
  datesTitle: 'Key dates',
  dates: [
    { tag: 'Obamacare', title: `By ${d(a.janFirstDeadline, 'en')}`, text: `Enroll by this date and your coverage starts January 1, ${a.planYear}.` },
    { tag: 'Obamacare', title: `By ${d(a.end, 'en', true)}`, text: 'Last day of open enrollment. Coverage starts February 1.' },
    { tag: 'Medicare', title: `${d(m.start, 'en')} – ${d(m.end, 'en')}`, text: `Annual period to change your Medicare Advantage or Part D plan. Changes take effect January 1, ${m.planYear}.` }
  ],
  bringTitle: 'What to have ready for the call',
  bring: [
    'Names and dates of birth of everyone on the plan',
    'An estimate of your household income for next year',
    'Your doctors and the medications you take',
    'Your current plan’s letter or card, if you have one'
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    { q: 'What if I miss the deadline?', a: 'Outside open enrollment you can only enroll or switch plans with a special enrollment period, for example after losing job-based coverage, moving, getting married or having a baby. Message me and we’ll check if you qualify.' },
    { q: 'Do I need to renew if I already have Obamacare?', a: 'Many plans renew automatically, but prices, premium help and in-network doctors change every year. It’s worth reviewing each season so you don’t overpay.' },
    { q: 'What if I already have Medicare Advantage?', a: `From ${d(m.start, 'en')} to ${d(m.end, 'en')} you can switch plans. Also, from January 1 to March 31 you can switch Advantage plans once or go back to Original Medicare.` },
    { q: 'How much does the call cost?', a: 'The call is free with no obligation. I compare plans from several carriers and explain the differences so you can decide.' }
  ]
};
