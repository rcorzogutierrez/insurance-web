// Reseñas de Google. Se copian a mano, palabra por palabra, desde el perfil de Google.
// Al llegar reseñas nuevas, actualiza `rating` y `count` y agrega las que quieras mostrar.
export const googleReviews = {
  writeUrl: 'https://g.page/r/CRe4PJMxRiRsEAE/review',
  rating: '5,0',
  ratingEn: '5.0',
  count: 60,
  items: [
    {
      author: 'Miguel D.',
      text: 'Súper profesional, amable y eficiente. Me ayudó a encontrar la mejor cobertura al mejor precio en muy poco tiempo. Totalmente recomendada.',
      lang: 'es',
      date: '2026-12'
    },
    {
      author: 'Alfredo M.',
      text: 'Danaidy was extremely helpful, highly knowledgeable, and demonstrated a great deal of experience in her field. Thank you.',
      lang: 'en',
      date: '2026-12'
    },
    {
      author: 'María G.',
      text: 'Danaidy is a very professional agent and she helped me a lot with my needs about my insurance. Highly recommend.',
      lang: 'en',
      date: '2022-06'
    }
  ]
} as const;
