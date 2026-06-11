// Imágenes para el home v2 (estilo units.gr, marca Persimmon).
// Reutilizamos los IDs de Unsplash ya probados en el proyecto (cargan estable),
// variando tamaño/recorte por contexto.
const U = 'https://images.unsplash.com/photo'
const Q = 'fit=crop&q=80'

const IDS = {
  concierto: '1470229722913-7c0e2dbbafd3',
  cita: '1516589178581-6cd7833ae3b2',
  boda: '1519741497674-611481863552',
  amigos: '1529156069898-49953e39b3ac',
  pareja: '1522673607200-164d1b6ce486',
  familia: '1511285560929-80b456fea0bc',
}

export const V2_IMGS = {
  // Hero full-bleed
  hero: `${U}-${IDS.amigos}?w=2000&h=1300&${Q}`,

  // "Cómo funciona" — imagen lateral
  proceso: `${U}-${IDS.pareja}?w=1000&h=1200&${Q}`,

  // "Todo incluido" — imagen vertical
  inclusive: `${U}-${IDS.boda}?w=1000&h=1300&${Q}`,

  // Galería de momentos (marquee / slider)
  moments: [
    `${U}-${IDS.concierto}?w=640&h=800&${Q}`,
    `${U}-${IDS.cita}?w=640&h=800&${Q}`,
    `${U}-${IDS.boda}?w=640&h=800&crop=faces&${Q}`,
    `${U}-${IDS.amigos}?w=640&h=800&${Q}`,
    `${U}-${IDS.pareja}?w=640&h=800&${Q}`,
    `${U}-${IDS.familia}?w=640&h=800&${Q}`,
  ],

  // Community — dos imágenes
  community: [
    `${U}-${IDS.pareja}?w=1100&h=900&${Q}`,
    `${U}-${IDS.amigos}?w=1100&h=900&${Q}`,
  ],

  // Tarjetas de producto (slider)
  productos: {
    'impresion-clasica': `${U}-${IDS.amigos}?w=900&h=1100&${Q}`,
    'polaroid-retro': `${U}-${IDS.pareja}?w=900&h=1100&${Q}`,
    'mini-album': `${U}-${IDS.familia}?w=900&h=1100&${Q}`,
  } as Record<string, string>,
}
