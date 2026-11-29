// Fechas de inscripción. Actualízalas cada año (las publica HealthCare.gov y Medicare.gov).
// Formato AAAA-MM-DD, hora de Miami.

export const enrollment = {
  // Mercado de seguros médicos (ACA / Obamacare), Florida usa HealthCare.gov
  aca: {
    planYear: 2027,
    start: '2026-11-01',
    janFirstDeadline: '2026-12-15', // para tener cobertura desde el 1 de enero
    end: '2027-01-15' // último día; la cobertura empieza el 1 de febrero
  },
  // Periodo anual de inscripción de Medicare (planes Advantage y Parte D)
  medicare: {
    planYear: 2027,
    start: '2026-10-15',
    end: '2026-12-07'
  }
} as const;

export const enrollmentPath = { es: '/inscripcion-abierta/', en: '/en/open-enrollment/' } as const;

/** "15 de diciembre" / "December 15" a partir de AAAA-MM-DD */
export function longDate(iso: string, lang: 'es' | 'en', withYear = false) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12));
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-US' : 'en-US', {
    day: 'numeric', month: 'long', ...(withYear ? { year: 'numeric' } : {}), timeZone: 'UTC'
  }).format(dt);
}
