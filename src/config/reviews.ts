// Reseñas de Google. Se copian a mano, palabra por palabra, desde el perfil de Google.
// Al llegar reseñas nuevas, actualiza `rating` y `count` y agrega las que quieras mostrar.
export const googleReviews = {
  // Perfil de Google (para leer todas) y el enlace directo para escribir una reseña.
  readUrl: 'https://share.google/7dTG7aG2LRTcFSUjE',
  writeUrl: 'https://g.page/r/CRe4PJMxRiRsEAE/review',
  rating: '5,0',
  ratingEn: '5.0',
  count: 60,
  items: [
    {
      author: 'Rose P.',
      text: 'Excelente profesional y maravillosa persona. Danaidy Silva se distingue por su dedicación, responsabilidad, calidad humana y compromiso con el bienestar de los demás. […] Sin duda, la recomiendo a quienes buscan una agente de seguros profesional, honesta y comprometida.',
      lang: 'es',
      date: '2026-12'
    },
    {
      author: 'Manuel Z.',
      text: 'Excellent service! Danaidy works in your case until it’s ready, no matter the hours. She is extremely professional!',
      lang: 'en',
      date: '2026-12'
    },
    {
      author: 'Ivette V.',
      text: 'I highly recommend Danaidy. She is always smiling, very knowledgeable, professional and well prepared to answer and explain clearly all your available options making it easier to choose.',
      lang: 'en',
      date: '2026-12'
    },
    {
      author: 'Adrian M.',
      text: 'Danaidy Silva provided exceptional service from start to finish. She was professional, knowledgeable, attentive, and always willing to answer my questions. Her dedication, kindness, and attention to detail made the entire experience smooth and stress-free.',
      lang: 'en',
      date: '2026-12'
    },
    {
      author: 'Alexei D.',
      text: 'Muy buena atención, orientación profesional y diferentes opciones para encontrar una cobertura que se ajuste a tus necesidades. ¡Lo recomiendo!',
      lang: 'es',
      date: '2026-12'
    },
    {
      author: 'Blue Flame',
      text: 'La recomiendo mil. Ayuda, aconseja y trata como familia, no encontrarán ninguna como ella.',
      lang: 'es',
      date: '2026-12'
    },
    {
      author: 'Aimeé D.',
      text: 'Es una agente muy amable y súper complaciente con todos sus clientes, muy profesional, a cualquier hora te responde.',
      lang: 'es',
      date: '2026-12'
    },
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
