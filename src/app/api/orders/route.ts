import { NextRequest, NextResponse } from 'next/server'
import type { CartItem, DeliveryData } from '@/types'
import { createCheckout } from '@/lib/recurrente'

interface OrderPayload {
  items: CartItem[]
  delivery: DeliveryData
  subtotal_centavos: number
  envio_centavos: number
  total_centavos: number
}

// In-memory order store for MVP demo (no Supabase required)
export const ORDERS = new Map<string, any>()

export async function POST(req: NextRequest) {
  try {
    const body: OrderPayload = await req.json()
    const { items, delivery, subtotal_centavos, envio_centavos, total_centavos } = body

    if (!items?.length) {
      return NextResponse.json({ error: 'El carrito está vacío' }, { status: 400 })
    }
    if (!delivery?.nombre || !delivery?.email || !delivery?.direccion) {
      return NextResponse.json({ error: 'Datos de entrega incompletos' }, { status: 400 })
    }

    const orderId = `ord_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`

    const order = {
      id: orderId,
      estado: 'pendiente_pago',
      subtotal_centavos,
      envio_centavos,
      total_centavos,
      envio_nombre: delivery.nombre,
      envio_telefono: delivery.telefono,
      envio_email: delivery.email,
      envio_direccion: delivery.direccion,
      envio_zona: delivery.zona,
      envio_referencia: delivery.referencia,
      items,
      created_at: new Date().toISOString(),
    }

    // Simulate payment processing (mock)
    const checkout = await createCheckout(order as any)
    order.estado = 'pagado'
    ;(order as any).recurrente_checkout_id = checkout.id

    ORDERS.set(orderId, order)

    return NextResponse.json({ orderId, checkoutId: checkout.id })
  } catch (err: any) {
    console.error('[orders]', err)
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  // Admin: list all orders
  const orders = Array.from(ORDERS.values()).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )
  return NextResponse.json({ orders })
}
