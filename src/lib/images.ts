const U = 'https://images.unsplash.com/photo'

// Hero polaroids — momentos de personas
export const HERO_IMGS = {
  concierto: `${U}-1470229722913-7c0e2dbbafd3?w=400&h=400&fit=crop&q=80`,
  cita:      `${U}-1516589178581-6cd7833ae3b2?w=400&h=400&fit=crop&q=80`,
  boda:      `${U}-1519741497674-611481863552?w=400&h=400&fit=crop&crop=faces&q=80`,
}

// Tarjetas de producto — fondo panorámico
export const CARD_IMGS = {
  print:    `${U}-1529156069898-49953e39b3ac?w=700&h=460&fit=crop&q=80`, // amigos
  polaroid: `${U}-1522673607200-164d1b6ce486?w=700&h=460&fit=crop&q=80`, // pareja riendo
  album:    `${U}-1511285560929-80b456fea0bc?w=700&h=460&fit=crop&q=80`, // boda/familia
}

// Detalle de producto — dos fotos pequeñas en los mocks
export const DETAIL_IMGS: Record<string, [string, string]> = {
  print:    [`${U}-1529156069898-49953e39b3ac?w=400&h=400&fit=crop&q=80`,
             `${U}-1516589178581-6cd7833ae3b2?w=400&h=400&fit=crop&q=80`],
  polaroid: [`${U}-1470229722913-7c0e2dbbafd3?w=400&h=400&fit=crop&q=80`,
             `${U}-1522673607200-164d1b6ce486?w=400&h=400&fit=crop&q=80`],
  album:    [`${U}-1519741497674-611481863552?w=400&h=400&fit=crop&q=80`,
             `${U}-1511285560929-80b456fea0bc?w=400&h=400&fit=crop&q=80`],
}
