import { notFound } from 'next/navigation'
import Link from 'next/link'
import ProductDetailClient from '@/components/catalog/ProductDetailClient'
import Topbar from '@/components/ui/Topbar'
import { CATALOG, getProduct } from '@/lib/catalog-data'

export function generateStaticParams() {
  return CATALOG.map((p) => ({ slug: p.slug }))
}

const GRADIENTS: Record<string, string> = {
  print: 'linear-gradient(135deg,#e8c9a0,#cf9a6a)',
  polaroid: 'linear-gradient(135deg,#cfa37a,#a8694a)',
  album: 'linear-gradient(135deg,#8a9a7d,#5c6b50)',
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
          <div
            className="rounded-2xl h-[380px] md:h-[480px] flex items-center justify-center relative overflow-hidden"
            style={{ background: GRADIENTS[product.tipo] }}
          >
            <div className="relative flex">
              <div
                className="bg-white p-2.5 pb-9 rounded-sm absolute"
                style={{
                  width: 150, height: 185,
                  boxShadow: '0 16px 34px rgba(39,32,25,0.18)',
                  transform: 'rotate(-7deg) translate(-50px,-10px)',
                }}
              >
                <div className="w-full h-[130px] rounded-sm" style={{ background: 'linear-gradient(135deg,#e8a87c,#c0553b)' }} />
              </div>
              <div
                className="bg-white p-2.5 pb-9 rounded-sm"
                style={{
                  width: 150, height: 185,
                  boxShadow: '0 16px 34px rgba(39,32,25,0.18)',
                  transform: 'rotate(6deg) translate(55px,15px)',
                }}
              >
                <div className="w-full h-[130px] rounded-sm" style={{ background: 'linear-gradient(135deg,#7e8d71,#4f5d44)' }} />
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
