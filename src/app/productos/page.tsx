import Link from 'next/link'
import Topbar from '@/components/ui/Topbar'
import { CATALOG } from '@/lib/catalog-data'
import { formatGTQ } from '@/lib/pricing'
import { CARD_IMGS } from '@/lib/images'

const THUMB_IMGS: Record<string, string> = {
  print:    CARD_IMGS.print,
  polaroid: CARD_IMGS.polaroid,
  album:    CARD_IMGS.album,
}

export default function CatalogPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Topbar />

      <main className="max-w-[1180px] mx-auto px-6 md:px-12 py-12">
        <div className="mb-10">
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-terra mb-3">
            Catálogo
          </p>
          <h1 className="font-serif font-semibold text-[38px] md:text-[50px] tracking-tight">
            Elegí tu formato
          </h1>
          <p className="text-ink-soft text-[16px] mt-3">
            Tres productos curados. Una sola cuenta. Entrega en Guatemala.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATALOG.map((product) => {
            const minPrice = Math.min(...(product.variants?.map((v) => v.precio_centavos) ?? [0]))
            const maxDias = Math.max(...(product.variants?.map((v) => v.dias_entrega_max) ?? [2]))
            const minDias = Math.min(...(product.variants?.map((v) => v.dias_entrega_min) ?? [1]))
            const tiempo = minDias === maxDias ? `${minDias} días` : `${minDias}–${maxDias} días`

            return (
              <Link
                key={product.id}
                href={`/productos/${product.slug}`}
                className="block bg-paper border border-line rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-terra no-underline text-ink"
              >
                <div className="h-[230px] relative flex items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={THUMB_IMGS[product.tipo]}
                    alt={product.nombre}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0" style={{ background: 'rgba(53,30,40,0.22)' }} />
                  <div
                    className="relative z-10 bg-white p-2.5 pb-8 rounded-sm"
                    style={{
                      boxShadow: '0 10px 24px rgba(53,30,40,0.3)',
                      transform: 'rotate(-3deg)',
                    }}
                  >
                    <div className="w-28 h-28 rounded-sm overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={THUMB_IMGS[product.tipo]} alt="" className="w-full h-full object-cover" aria-hidden />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-[22px] font-semibold mb-1.5">
                    {product.nombre}
                  </h3>
                  <p className="text-[14px] text-ink-soft leading-snug mb-4 min-h-[42px]">
                    {product.descripcion}
                  </p>
                  <div className="flex justify-between items-center pt-3.5 border-t border-line">
                    <span className="font-serif text-[20px] font-semibold">
                      desde {formatGTQ(minPrice)}
                    </span>
                    <span className="text-[12px] font-semibold text-sage bg-[rgba(174,184,160,0.12)] px-2.5 py-1 rounded-full">
                      {tiempo}
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </main>

      <footer className="text-center py-10 text-[12px] text-ink-soft border-t border-line mt-12">
        Proyecto BTStudios × Optima Studio Corp · 2026
      </footer>
    </div>
  )
}
