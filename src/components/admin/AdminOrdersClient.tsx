'use client'

import { useEffect, useState, useCallback } from 'react'
import { formatGTQ } from '@/lib/pricing'
import Button from '@/components/ui/Button'

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  pendiente_pago: { label: 'Pendiente',    color: '#5C5247' },
  pagado:         { label: 'Pagado',       color: '#C0553B' },
  en_produccion:  { label: 'Produciendo',  color: '#9E3F2B' },
  despachado:     { label: 'Despachado',   color: '#6E7E63' },
  entregado:      { label: 'Entregado',    color: '#4a5e3f' },
  cancelado:      { label: 'Cancelado',    color: '#999' },
}

const NEXT_STATE: Record<string, string> = {
  pagado:        'en_produccion',
  en_produccion: 'despachado',
  despachado:    'entregado',
}

export default function AdminOrdersClient() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)

  const load = useCallback(async () => {
    const res = await fetch('/api/orders')
    const d = await res.json()
    setOrders(d.orders ?? [])
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])

  async function advanceState(orderId: string, currentState: string) {
    const next = NEXT_STATE[currentState]
    if (!next) return
    setUpdating(orderId)
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: next }),
      })
      await load()
    } finally {
      setUpdating(null)
    }
  }

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-20 bg-paper border border-line rounded-xl animate-pulse" />
        ))}
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-20 text-ink-soft">
        <p className="text-[18px] mb-3">Sin pedidos aún</p>
        <p className="text-[14px]">Los pedidos aparecen aquí cuando se procesen en el checkout.</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {orders.map((order) => {
        const statusInfo = STATUS_LABELS[order.estado] ?? { label: order.estado, color: '#999' }
        const nextAction = NEXT_STATE[order.estado]
        const isOpen = expanded === order.id

        return (
          <div
            key={order.id}
            className="bg-paper border border-line rounded-xl overflow-hidden"
          >
            {/* Row */}
            <div
              className="flex items-center gap-4 px-5 py-4 cursor-pointer hover:bg-cream transition-colors"
              onClick={() => setExpanded(isOpen ? null : order.id)}
            >
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[15px] truncate">
                  {order.envio_nombre}
                </p>
                <p className="text-[13px] text-ink-soft truncate">
                  {order.id.slice(0, 20)}… · {new Date(order.created_at).toLocaleString('es-GT')}
                </p>
              </div>

              <span
                className="text-[12px] font-bold tracking-wide uppercase px-3 py-1.5 rounded-full shrink-0"
                style={{
                  color: statusInfo.color,
                  background: `${statusInfo.color}18`,
                }}
              >
                {statusInfo.label}
              </span>

              <span className="font-display font-semibold text-[18px] shrink-0">
                {formatGTQ(order.total_centavos)}
              </span>

              <svg
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className={`shrink-0 text-ink-soft transition-transform ${isOpen ? 'rotate-180' : ''}`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>

            {/* Detail */}
            {isOpen && (
              <div className="px-5 pb-5 border-t border-line">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  {/* Delivery info */}
                  <div>
                    <p className="text-[13px] font-bold tracking-wider uppercase text-ink-soft mb-3">
                      Datos de entrega
                    </p>
                    <div className="space-y-1 text-[14px]">
                      <p><strong>Nombre:</strong> {order.envio_nombre}</p>
                      <p><strong>Teléfono:</strong> {order.envio_telefono}</p>
                      <p><strong>Email:</strong> {order.envio_email}</p>
                      <p><strong>Dirección:</strong> {order.envio_direccion}</p>
                      <p><strong>Zona:</strong> {order.envio_zona}</p>
                      {order.envio_referencia && (
                        <p><strong>Referencia:</strong> {order.envio_referencia}</p>
                      )}
                    </div>
                  </div>

                  {/* Items */}
                  <div>
                    <p className="text-[13px] font-bold tracking-wider uppercase text-ink-soft mb-3">
                      Items ({order.items?.length ?? 0})
                    </p>
                    <div className="space-y-2">
                      {(order.items ?? []).map((item: any, i: number) => (
                        <div key={i} className="flex justify-between text-[14px]">
                          <span>
                            {item.product?.nombre} · {item.variant?.nombre} × {item.cantidad}
                          </span>
                          <span className="font-semibold">{formatGTQ(item.variant?.precio_centavos * item.cantidad)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-line flex justify-between font-display font-semibold text-[18px]">
                      <span>Total</span>
                      <span>{formatGTQ(order.total_centavos)}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-5 pt-4 border-t border-line">
                  {nextAction && (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => advanceState(order.id, order.estado)}
                      disabled={updating === order.id}
                    >
                      {updating === order.id ? 'Actualizando…' : `Marcar como: ${STATUS_LABELS[nextAction]?.label}`}
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(`/api/orders/${order.id}`, '_blank')}
                  >
                    Ver JSON
                  </Button>
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
