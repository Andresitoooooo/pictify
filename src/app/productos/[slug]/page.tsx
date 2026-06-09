import { notFound } from 'next/navigation'
import Link from 'next/link'
import ProductDetailClient from '@/components/catalog/ProductDetailClient'
import Topbar from '@/components/ui/Topbar'
import { CATALOG, getProduct } from '@/lib/catalog-data'
import { DETAIL_IMGS } from '@/lib/images'

export function generateStaticParams() {
  return CATALOG.map((p) => ({ slug: p.slug }))
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  return (
    <div className="min-h-screen bg-cream">
      <Topbar />
      <main className="max-w-[1180px] mx-auto px-6 md:px-12 py-12">
        <p className="text-[13px] text-ink-soft mb-8">
          <Link href="/productos" className="hover:text-ink transition-colors">
            Productos
          </Link>{' '}
          / <strong>{product.nombre}</strong>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
          {/* Visual */}
          <div className="rounded-2xl h-[380px] md:h-[480px] flex items-center justify-center relative overflow-hidden bg-[#e8d9c4]">
            {/* background image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={DETAIL_IMGS[product.tipo][0]}
              alt=""
              aria-hidden
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0" style={{ background: 'rgba(39,32,25,0.18)' }} />
            <div className="relative flex z-10">
              <div
                className="bg-white p-2.5 pb-9 rounded-sm absolute overflow-hidden"
                style={{
                  width: 150, height: 185,
                  boxShadow: '0 16px 34px rgba(39,32,25,0.28)',
                  transform: 'rotate(-7deg) translate(-50px,-10px)',
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={DETAIL_IMGS[product.tipo][0]} alt="" className="w-full h-[130px] object-cover rounded-sm" aria-hidden />
              </div>
              <div
                className="bg-white p-2.5 pb-9 rounded-sm overflow-hidden"
                style={{
                  width: 150, height: 185,
                  boxShadow: '0 16px 34px rgba(39,32,25,0.28)',
                  transform: 'rotate(6deg) translate(55px,15px)',
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={DETAIL_IMGS[product.tipo][1]} alt="" className="w-full h-[130px] object-cover rounded-sm" aria-hidden />
              </div>
            </div>
          </div>

          {/* Detail */}
          <ProductDetailClient product={product} />
        </div>
      </main>
    </div>
  )
}
