import CheckoutClient from '@/components/checkout/CheckoutClient'
import Topbar from '@/components/ui/Topbar'

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Topbar />
      <main className="max-w-[1180px] mx-auto px-6 md:px-12 py-12">
        <p className="text-[13px] text-ink-soft mb-8">
          Carrito / <strong>Finalizar pedido</strong>
        </p>
        <CheckoutClient />
      </main>
    </div>
  )
}
