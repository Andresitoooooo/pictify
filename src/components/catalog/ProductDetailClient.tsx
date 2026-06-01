'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Product, ProductVariant } from '@/types'
import { formatGTQ, calcDeliveryDate } from '@/lib/pricing'
import { useCartStore } from '@/store/cart'
import { useEditorStore } from '@/store/editor'
import Button from '@/components/ui/Button'

export default function ProductDetailClient({ product }: { product: Product }) {
  const variants = product.variants ?? []
  const [selected, setSelected] = useState<ProductVariant>(variants[0])
  const router = useRouter()
  const addItem = useCartStore((s) => s.addItem)
  const setEditorProduct = useEditorStore((s) => s.setProduct)

  function handleCustomize() {
    setEditorProduct(product, selected)
    addItem({
      variantId: selected.id,
      canvasState: {
        filter: 'none',
        brightness: 0,
        contrast: 0,
        saturation: 0,
        caption: '',
        imageUrl: null,
        imageTransform: { x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0 },
      },
      variant: selected,
      product,
      cantidad: 1,
    })
    router.push(`/editor/${selected.id}`)
  }

  return (
    <div>
      <p className="text-terra font-semibold text-[13px] tracking-[0.1em] uppercase mb-2">
        {product.tipo === 'polaroid' ? '★ El favorito' : product.tipo === 'album' ? '★ Premium' : 'Clásico'}
      </p>
      <h1 className="font-display font-semibold text-[42px] md:text-[46px] tracking-tight mb-2">
        {product.nombre}
      </h1>
      <p className="font-display text-[32px] font-semibold mb-5">
        desde {formatGTQ(Math.min(...variants.map((v) => v.precio_centavos)))}
        <span className="font-body text-[15px] font-normal text-ink-soft ml-2">
          / {variants[0]?.nombre}
        </span>
      </p>
      <p className="text-[16px] leading-relaxed text-ink-soft mb-7">{product.descripcion}</p>

      <p className="text-[13px] font-bold tracking-[0.06em] uppercase text-ink-soft mb-3">
        {product.tipo === 'polaroid' ? 'Elegí tu pack' : product.tipo === 'album' ? 'Elegí tu álbum' : 'Elegí tu tamaño'}
      </p>
      <div className="flex gap-3 mb-7 flex-wrap">
        {variants.map((v) => (
          <button
            key={v.id}
            onClick={() => setSelected(v)}
            className={`border-[1.5px] rounded-xl p-4 text-center cursor-pointer transition-all duration-200 flex-1 min-w-[100px] ${
              selected.id === v.id
                ? 'border-terra bg-[rgba(192,85,59,0.06)]'
                : 'border-line bg-paper hover:border-ink-soft'
            }`}
          >
            <span className="font-display text-[22px] font-semibold block">{v.nombre.split('·')[0].trim()}</span>
            <span className="text-[12px] text-ink-soft mt-1 block">{formatGTQ(v.precio_centavos)}</span>
          </button>
        ))}
      </div>

      <div className="inline-flex items-center gap-2 bg-[rgba(110,126,99,0.12)] text-sage font-semibold text-[13px] px-3.5 py-2 rounded-full mb-7">
        ⏱ Entrega estimada:{' '}
        {calcDeliveryDate(selected.dias_entrega_min, selected.dias_entrega_max)}
      </div>

      <div className="flex gap-3">
        <Button variant="primary" size="lg" className="flex-1" onClick={handleCustomize}>
          Personalizar →
        </Button>
      </div>
    </div>
  )
}
