// Reseñas de Google. Se copian a mano, palabra por palabra, desde el perfil de Google.
// Al llegar reseñas nuevas, actualiza `rating` y `count` y agrega las que quieras mostrar.
export const googleReviews = {
  writeUrl: 'https://g.page/r/CRe4PJMxRiRsEAE/review',
  rating: '5,0',
  ratingEn: '5.0',
  count: 3,
  items: [
    {
      author: 'María G.',
      text: 'Danaidy is a very professional agent and she helped me a lot with my needs about my insurance. Highly recommend.',
      lang: 'en',
      date: '2022-06'
    }
  ]
} as const;
