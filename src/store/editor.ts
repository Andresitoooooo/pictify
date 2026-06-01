import { create } from 'zustand'
import type { KonvaCanvasState, ProductVariant, Product } from '@/types'

const DEFAULT_CANVAS: KonvaCanvasState = {
  filter: 'none',
  brightness: 0,
  contrast: 0,
  saturation: 0,
  caption: '',
  imageUrl: null,
  imageTransform: { x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0 },
}

interface EditorStore {
  product: Product | null
  variant: ProductVariant | null
  canvasState: KonvaCanvasState
  savedDesignId: string | null
  isSaving: boolean
  resolutionWarning: string | null

  setProduct: (p: Product, v: ProductVariant) => void
  setVariant: (v: ProductVariant) => void
  setFilter: (filter: string) => void
  setBrightness: (v: number) => void
  setContrast: (v: number) => void
  setSaturation: (v: number) => void
  setCaption: (text: string) => void
  setImageUrl: (url: string) => void
  setImageTransform: (t: Partial<KonvaCanvasState['imageTransform']>) => void
  setSavedDesignId: (id: string) => void
  setIsSaving: (v: boolean) => void
  setResolutionWarning: (msg: string | null) => void
  reset: () => void
}

export const useEditorStore = create<EditorStore>((set) => ({
  product: null,
  variant: null,
  canvasState: DEFAULT_CANVAS,
  savedDesignId: null,
  isSaving: false,
  resolutionWarning: null,

  setProduct: (p, v) => set({ product: p, variant: v }),
  setVariant: (v) => set({ variant: v }),
  setFilter: (filter) =>
    set((s) => ({ canvasState: { ...s.canvasState, filter } })),
  setBrightness: (brightness) =>
    set((s) => ({ canvasState: { ...s.canvasState, brightness } })),
  setContrast: (contrast) =>
    set((s) => ({ canvasState: { ...s.canvasState, contrast } })),
  setSaturation: (saturation) =>
    set((s) => ({ canvasState: { ...s.canvasState, saturation } })),
  setCaption: (caption) =>
    set((s) => ({ canvasState: { ...s.canvasState, caption } })),
  setImageUrl: (imageUrl) =>
    set((s) => ({
      canvasState: {
        ...s.canvasState,
        imageUrl,
        imageTransform: DEFAULT_CANVAS.imageTransform,
      },
    })),
  setImageTransform: (t) =>
    set((s) => ({
      canvasState: {
        ...s.canvasState,
        imageTransform: { ...s.canvasState.imageTransform, ...t },
      },
    })),
  setSavedDesignId: (id) => set({ savedDesignId: id }),
  setIsSaving: (isSaving) => set({ isSaving }),
  setResolutionWarning: (resolutionWarning) => set({ resolutionWarning }),
  reset: () =>
    set({ canvasState: DEFAULT_CANVAS, savedDesignId: null, resolutionWarning: null }),
}))
