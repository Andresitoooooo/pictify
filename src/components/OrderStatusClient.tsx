'use client'

import { useEffect, useState } from 'react'
import { formatGTQ } from '@/lib/pricing'

const STATUS_LABELS: Record<string, { label: string; icon: string }> = {
  pendiente_pago: { label: 'Pendiente de pago', icon: '⏳' },
  pagado:         { label: 'Pago confirmado — en producción', icon: '✅' },
  en_produccion:  { label: 'Imprimiendo', icon: '🖨️' },
  despachado:     { label: 'En camino', icon: '🚚' },
  entregado:      { label: 'Entregado', icon: '📦' },
  cancelado:      { label: 'Cancelado', icon: '❌' },
}

export default function OrderStatusClient({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/orders/${orderId}`)
      .then((r) => r.json())
      .then((d) => setOrder(d.order))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [orderId])

  if (loading) return <div className="text-ink-soft text-[14px]">Cargando estado…</div>
  if (!order) return null

  const status = STATUS_LABELS[order.estado] ?? { label: order.estado, icon: '•' }

  return (
    <div className="bg-[rgba(174,184,160,0.1)] rounded-xl px-5 py-4 text-[14px] text-sage font-semibold flex items-center gap-2 justify-center">
      <span>{status.icon}</span>
      <span>{status.label}</span>
      {order.total_centavos && (
        <span className="text-ink-soft font-normal ml-2">
          · {formatGTQ(order.total_centavos)}
        </span>
      )}
    </div>
  )
}
