export interface Product {
  id: string
  slug: string
  nombre: string
  descripcion: string
  tipo: 'print' | 'polaroid' | 'album'
  activo: boolean
  variants?: ProductVariant[]
}

export interface ProductVariant {
  id: string
  product_id: string
  nombre: string
  precio_centavos: number
  dpi_objetivo: number
  ancho_px: number
  alto_px: number
  dias_entrega_min: number
  dias_entrega_max: number
}

export interface Design {
  id: string
  user_id: string
  variant_id: string
  canvas_json: KonvaCanvasState
  source_image_paths: string[]
  preview_path: string | null
  created_at: string
}

export interface KonvaCanvasState {
  filter: string
  brightness: number
  contrast: number
  saturation: number
  caption: string
  imageUrl: string | null
  imageTransform: {
    x: number
    y: number
    scaleX: number
    scaleY: number
    rotation: number
  }
}

export type OrderStatus =
  | 'pendiente_pago'
  | 'pagado'
  | 'en_produccion'
  | 'despachado'
  | 'entregado'
  | 'cancelado'

export interface Order {
  id: string
  user_id: string
  estado: OrderStatus
  subtotal_centavos: number
  envio_centavos: number
  total_centavos: number
  envio_nombre: string
  envio_telefono: string
  envio_email: string
  envio_direccion: string
  envio_zona: string
  envio_referencia: string
  recurrente_checkout_id: string | null
  created_at: string
  items?: OrderItem[]
}

export interface OrderItem {
  id: string
  order_id: string
  design_id: string
  variant_id: string
  cantidad: number
  precio_unit_centavos: number
  print_ready_path: string | null
  design?: Design
  variant?: ProductVariant
}

export interface CartItem {
  variantId: string
  designId?: string
  canvasState: KonvaCanvasState
  variant: ProductVariant
  product: Product
  cantidad: number
}

export interface DeliveryData {
  nombre: string
  telefono: string
  email: string
  direccion: string
  zona: string
  referencia: string
}

export const ZONA_ENVIO: Record<string, number> = {
  'zona-central': 2500,
  'zona-periferia': 3500,
  'departamental': 5000,
}
