import { NextRequest, NextResponse } from 'next/server'
import { ORDERS } from '../route'

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const order = ORDERS.get(id)
  if (!order) return NextResponse.json({ error: 'Orden no encontrada' }, { status: 404 })
  return NextResponse.json({ order })
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const order = ORDERS.get(id)
  if (!order) return NextResponse.json({ error: 'Orden no encontrada' }, { status: 404 })

  const body = await req.json()
  const VALID_STATES = ['pendiente_pago', 'pagado', 'en_produccion', 'despachado', 'entregado', 'cancelado']
  if (body.estado && !VALID_STATES.includes(body.estado)) {
    return NextResponse.json({ error: 'Estado inválido' }, { status: 400 })
  }

  const updated = { ...order, ...body }
  ORDERS.set(id, updated)
  return NextResponse.json({ order: updated })
}
