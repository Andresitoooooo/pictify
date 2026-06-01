import Link from 'next/link'
import Topbar from '@/components/ui/Topbar'
import OrderStatusClient from '@/components/OrderStatusClient'

export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div className="min-h-screen bg-cream">
      <Topbar />
      <main className="max-w-[600px] mx-auto px-6 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-[rgba(110,126,99,0.15)] flex items-center justify-center mx-auto mb-6">
          <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="#6E7E63" strokeWidth={2}>
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h1 className="font-display font-semibold text-[36px] tracking-tight mb-3">
          ¡Pedido recibido!
        </h1>
        <p className="text-ink-soft text-[16px] leading-relaxed mb-6">
          Tu orden está en producción. Te avisamos por correo cuando esté en camino.
        </p>
        <div className="bg-paper border border-line rounded-2xl px-6 py-5 mb-8 text-left">
          <p className="text-[13px] font-bold tracking-wider uppercase text-ink-soft mb-2">
            Número de pedido
          </p>
          <p className="font-display text-[20px] font-semibold text-terra">{id.slice(0, 16)}…</p>
        </div>
        <OrderStatusClient orderId={id} />
        <div className="flex flex-col gap-3 mt-8">
          <Link
            href="/productos"
            className="inline-block bg-terra text-white font-semibold text-[14px] px-8 py-4 rounded-full hover:bg-terra-deep transition-colors"
          >
            Crear otro pedido
          </Link>
          <Link
            href="/"
            className="inline-block text-ink-soft text-[14px] hover:text-ink transition-colors"
          >
            Volver al inicio
          </Link>
        </div>
      </main>
    </div>
  )
}
