import type { Product } from '@/types'

export const CATALOG: Product[] = [
  {
    id: 'prod-print',
    slug: 'impresion-clasica',
    nombre: 'Impresión clásica',
    descripcion:
      'Tus fotos en papel fotográfico mate o brillante. Calidad de laboratorio, entregada en tu puerta.',
    tipo: 'print',
    activo: true,
    variants: [
      { id: 'var-4x6m',   product_id: 'prod-print', nombre: '4×6" mate',       precio_centavos: 500,   dpi_objetivo: 300, ancho_px: 1200, alto_px: 1800, dias_entrega_min: 1, dias_entrega_max: 2 },
      { id: 'var-4x6b',   product_id: 'prod-print', nombre: '4×6" brillante',   precio_centavos: 600,   dpi_objetivo: 300, ancho_px: 1200, alto_px: 1800, dias_entrega_min: 1, dias_entrega_max: 2 },
      { id: 'var-5x7m',   product_id: 'prod-print', nombre: '5×7" mate',        precio_centavos: 900,   dpi_objetivo: 300, ancho_px: 1500, alto_px: 2100, dias_entrega_min: 1, dias_entrega_max: 2 },
      { id: 'var-5x7b',   product_id: 'prod-print', nombre: '5×7" brillante',   precio_centavos: 1000,  dpi_objetivo: 300, ancho_px: 1500, alto_px: 2100, dias_entrega_min: 1, dias_entrega_max: 2 },
      { id: 'var-8x10m',  product_id: 'prod-print', nombre: '8×10" mate',       precio_centavos: 3500,  dpi_objetivo: 300, ancho_px: 2400, alto_px: 3000, dias_entrega_min: 1, dias_entrega_max: 2 },
      { id: 'var-8x10b',  product_id: 'prod-print', nombre: '8×10" brillante',  precio_centavos: 4500,  dpi_objetivo: 300, ancho_px: 2400, alto_px: 3000, dias_entrega_min: 1, dias_entrega_max: 2 },
    ],
  },
  {
    id: 'prod-polaroid',
    slug: 'polaroid-retro',
    nombre: 'Polaroid retro',
    descripcion:
      'El formato instantáneo clásico: marco blanco con espacio para escribir tus notas. Papel premium, colores cálidos.',
    tipo: 'polaroid',
    activo: true,
    variants: [
      { id: 'var-pol6',  product_id: 'prod-polaroid', nombre: 'Pack de 6',   precio_centavos: 6000,  dpi_objetivo: 300, ancho_px: 1181, alto_px: 1417, dias_entrega_min: 1, dias_entrega_max: 2 },
      { id: 'var-pol12', product_id: 'prod-polaroid', nombre: 'Pack de 12',  precio_centavos: 11000, dpi_objetivo: 300, ancho_px: 1181, alto_px: 1417, dias_entrega_min: 1, dias_entrega_max: 2 },
      { id: 'var-pol24', product_id: 'prod-polaroid', nombre: 'Pack de 24',  precio_centavos: 20000, dpi_objetivo: 300, ancho_px: 1181, alto_px: 1417, dias_entrega_min: 1, dias_entrega_max: 2 },
    ],
  },
  {
    id: 'prod-album',
    slug: 'mini-album',
    nombre: 'Mini-álbum de bolsillo',
    descripcion:
      'Un pequeño libro de fotos hecho a mano. De 20 a 40 páginas para contar toda una historia.',
    tipo: 'album',
    activo: true,
    variants: [
      { id: 'var-alb20s', product_id: 'prod-album', nombre: '20 páginas · pasta suave', precio_centavos: 18000, dpi_objetivo: 300, ancho_px: 1063, alto_px: 1417, dias_entrega_min: 3, dias_entrega_max: 5 },
      { id: 'var-alb20d', product_id: 'prod-album', nombre: '20 páginas · pasta dura',  precio_centavos: 24000, dpi_objetivo: 300, ancho_px: 1063, alto_px: 1417, dias_entrega_min: 3, dias_entrega_max: 5 },
      { id: 'var-alb40s', product_id: 'prod-album', nombre: '40 páginas · pasta suave', precio_centavos: 30000, dpi_objetivo: 300, ancho_px: 1063, alto_px: 1417, dias_entrega_min: 3, dias_entrega_max: 5 },
      { id: 'var-alb40d', product_id: 'prod-album', nombre: '40 páginas · pasta dura',  precio_centavos: 45000, dpi_objetivo: 300, ancho_px: 1063, alto_px: 1417, dias_entrega_min: 4, dias_entrega_max: 7 },
    ],
  },
]

export function getProduct(slug: string): Product | undefined {
  return CATALOG.find((p) => p.slug === slug)
}

export function getVariant(variantId: string) {
  for (const p of CATALOG) {
    const v = p.variants?.find((v) => v.id === variantId)
    if (v) return { product: p, variant: v }
  }
  return null
}
