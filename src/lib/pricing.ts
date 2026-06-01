import type { CartItem, ZONA_ENVIO as ZonaEnvio } from '@/types'

const ZONAS: Record<string, number> = {
  'zona-central': 2500,   // zonas 1-12: Q25
  'zona-periferia': 3500, // zonas 13-25: Q35
  'departamental': 5000,  // fuera de capital: Q50
}

export function calcEnvio(zona: string): number {
  return ZONAS[zona] ?? ZONAS['zona-central']
}

export function calcSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.variant.precio_centavos * item.cantidad, 0)
}

export function formatGTQ(centavos: number): string {
  return `Q${(centavos / 100).toFixed(2)}`
}

export function calcDeliveryDate(diasMin: number, diasMax: number): string {
  const today = new Date()
  const minDate = new Date(today)
  minDate.setDate(today.getDate() + diasMin)
  const maxDate = new Date(today)
  maxDate.setDate(today.getDate() + diasMax)

  const fmt = (d: Date) =>
    d.toLocaleDateString('es-GT', { weekday: 'long', day: 'numeric', month: 'long' })

  return `${fmt(minDate)} — ${fmt(maxDate)}`
}

export function getZonaFromString(input: string): string {
  const lower = input.toLowerCase()
  const num = parseInt(lower.replace(/\D/g, ''), 10)
  if (num >= 1 && num <= 12) return 'zona-central'
  if (num >= 13 && num <= 25) return 'zona-periferia'
  return 'departamental'
}

export function validateImageResolution(
  imageWidth: number,
  imageHeight: number,
  printWidthPx: number,
  printHeightPx: number
): { ok: boolean; message?: string } {
  if (imageWidth < printWidthPx * 0.7 || imageHeight < printHeightPx * 0.7) {
    return {
      ok: false,
      message: `La imagen tiene baja resolución para este tamaño. Se recomienda al menos ${printWidthPx}×${printHeightPx}px para 300 DPI. La impresión puede verse pixelada.`,
    }
  }
  return { ok: true }
}
