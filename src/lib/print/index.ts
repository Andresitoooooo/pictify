import type { KonvaCanvasState, ProductVariant } from '@/types'

export interface PrintReadyOptions {
  canvasState: KonvaCanvasState
  variant: ProductVariant
}

export function getPrintReadyFilename(orderId: string, itemId: string): string {
  return `print-ready/${orderId}/${itemId}.png`
}

export function getBleedPx(dpi: number): number {
  const bleedMm = 3
  return Math.round((bleedMm / 25.4) * dpi)
}

export function getPrintDimensions(variant: ProductVariant): {
  width: number
  height: number
  widthWithBleed: number
  heightWithBleed: number
} {
  const bleed = getBleedPx(variant.dpi_objetivo)
  return {
    width: variant.ancho_px,
    height: variant.alto_px,
    widthWithBleed: variant.ancho_px + bleed * 2,
    heightWithBleed: variant.alto_px + bleed * 2,
  }
}
