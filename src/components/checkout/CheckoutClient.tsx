'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/store/cart'
import { formatGTQ, calcSubtotal, calcEnvio, calcDeliveryDate, getZonaFromString } from '@/lib/pricing'
import type { DeliveryData } from '@/types'
import Button from '@/components/ui/Button'

const EMPTY_DELIVERY: DeliveryData = {
  nombre: '',
  telefono: '',
  email: '',
  direccion: '',
  zona: '',
  referencia: '',
}

export default function CheckoutClient() {
  const router = useRouter()
  const { items, setDelivery, clear } = useCartStore()
  const [delivery, setLocalDelivery] = useState<DeliveryData>(EMPTY_DELIVERY)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof DeliveryData, string>>>({})

  const subtotal = calcSubtotal(items)
  const zonaKey = getZonaFromString(delivery.zona || 'zona-central')
  const envio = calcEnvio(zonaKey)
  const total = subtotal + envio

  const maxDias = Math.max(...items.map((i) => i.variant.dias_entrega_max), 2)
  const minDias = Math.min(...items.map((i) => i.variant.dias_entrega_min), 1)
  const eta = calcDeliveryDate(minDias, maxDias)

  function validate(): boolean {
    const e: typeof errors = {}
    if (!delivery.nombre.trim()) e.nombre = 'Requerido'
    if (!delivery.telefono.trim()) e.telefono = 'Requerido'
    if (!delivery.email.trim() || !delivery.email.includes('@')) e.email = 'Email inválido'
    if (!delivery.direccion.trim()) e.direccion = 'Requerido'
    if (!delivery.zona.trim()) e.zona = 'Requerido'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handlePay() {
    if (!validate()) return
    setLoading(true)
    try {
      setDelivery(delivery)
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          delivery,
          subtotal_centavos: subtotal,
          envio_centavos: envio,
          total_centavos: total,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Error al crear la orden')
      clear()
      router.push(`/pedido/${data.orderId}`)
    } catch (err: any) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  function field(
    key: keyof DeliveryData,
    label: string,
    type = 'text',
    placeholder = ''
  ) {
    return (
      <div className="mb-3.5">
        <label className="block text-[13px] font-semibold text-ink-soft mb-1.5">{label}</label>
        <input
          type={type}
          value={delivery[key]}
          placeholder={placeholder}
          onChange={(e) => setLocalDelivery((d) => ({ ...d, [key]: e.target.value }))}
          className={`w-full px-3.5 py-3 border rounded-xl font-body text-[15px] bg-paper text-ink focus:outline-none transition-colors ${
            errors[key] ? 'border-terra' : 'border-line focus:border-terra'
          }`}
        />
        {errors[key] && (
          <p className="text-[12px] text-terra mt-1">{errors[key]}</p>
        )}
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-ink-soft text-lg mb-6">Tu carrito está vacío</p>
        <Button variant="primary" onClick={() => router.push('/productos')}>
          Ver productos
        </Button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
      {/* Form */}
      <div>
        {/* Delivery */}
        <div className="mb-8">
          <h3 className="font-display text-[22px] font-semibold mb-5 flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-terra text-white font-body text-[13px] font-bold flex items-center justify-center">
              1
            </span>
            ¿A dónde lo enviamos?
          </h3>
          {field('nombre', 'Nombre completo', 'text', 'Andrea Morales')}
          <div className="grid grid-cols-2 gap-3.5">
            <div>{field('telefono', 'Teléfono', 'tel', '+502 5512 3344')}</div>
            <div>{field('email', 'Correo', 'email', 'andrea@email.com')}</div>
          </div>
          {field('direccion', 'Dirección', 'text', '12 calle 5-43, Zona 10, Ciudad de Guatemala')}
          <div className="grid grid-cols-2 gap-3.5">
            <div>{field('zona', 'Zona / Municipio', 'text', 'Zona 10')}</div>
            <div>{field('referencia', 'Referencia', 'text', 'Edificio Avante, apto 7B')}</div>
          </div>
        </div>

        {/* Payment */}
        <div>
          <h3 className="font-display text-[22px] font-semibold mb-5 flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-terra text-white font-body text-[13px] font-bold flex items-center justify-center">
              2
            </span>
            Método de pago
          </h3>
          <div className="border-[1.5px] border-terra bg-[rgba(192,85,59,0.05)] rounded-xl p-4 flex items-center gap-3.5 mb-3">
            <div className="w-5 h-5 rounded-full border-[6px] border-terra bg-white shrink-0" />
            <div className="flex-1">
              <strong className="text-[15px] font-semibold block">Tarjeta de crédito o débito</strong>
              <small className="text-[12px] text-ink-soft">Pago seguro · Visa, Mastercard, hasta 12 cuotas</small>
            </div>
            <span className="font-display font-semibold text-[15px] text-terra">Recurrente</span>
          </div>
          <p className="text-[13px] text-ink-soft leading-relaxed">
            El pago se procesa antes de imprimir. Te enviamos confirmación por correo.
          </p>
        </div>
      </div>

      {/* Summary */}
      <div
        className="bg-paper border border-line rounded-2xl p-7 sticky top-24"
      >
        <h3 className="font-display font-semibold text-[20px] mb-5">Tu pedido</h3>

        {items.map((item) => (
          <div key={item.variantId} className="flex gap-3.5 pb-5 mb-5 border-b border-line">
            <div
              className="w-14 h-14 rounded-lg shrink-0"
              style={{ background: 'linear-gradient(135deg,#e8a87c,#bf5238)' }}
            />
            <div>
              <strong className="text-[15px] font-semibold block">{item.product.nombre}</strong>
              <small className="text-[13px] text-ink-soft">
                {item.variant.nombre} · x{item.cantidad}
              </small>
              {item.canvasState.caption && (
                <small className="text-[13px] text-ink-soft block italic">
                  "{item.canvasState.caption}"
                </small>
              )}
            </div>
          </div>
        ))}

        <div className="flex justify-between text-[14px] text-ink-soft mb-2.5">
          <span>Subtotal</span>
          <span>{formatGTQ(subtotal)}</span>
        </div>
        <div className="flex justify-between text-[14px] text-ink-soft mb-2.5">
          <span>Envío · {delivery.zona || 'Zona central'}</span>
          <span>{formatGTQ(envio)}</span>
        </div>
        <div className="flex justify-between font-display text-[22px] font-semibold text-ink border-t border-line pt-3.5 mt-1.5">
          <span>Total</span>
          <span>{formatGTQ(total)}</span>
        </div>

        <div className="bg-[rgba(110,126,99,0.12)] rounded-xl px-3.5 py-3 flex items-center gap-2.5 text-[13px] text-sage font-semibold my-5">
          ⏱ Entrega estimada: <strong className="text-sage">{eta}</strong>
        </div>

        <Button
          variant="primary"
          size="lg"
          className="w-full"
          onClick={handlePay}
          disabled={loading}
        >
          {loading ? 'Procesando…' : `Pagar ${formatGTQ(total)}`}
        </Button>

        <p className="text-[11px] text-ink-soft text-center mt-3">
          🔒 Pago protegido · Garantía de reimpresión
        </p>
      </div>
    </div>
  )
}
