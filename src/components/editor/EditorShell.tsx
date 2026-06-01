'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { Product, ProductVariant } from '@/types'
import { useEditorStore } from '@/store/editor'
import { useCartStore } from '@/store/cart'
import { formatGTQ, calcEnvio } from '@/lib/pricing'
import EditorCanvas from './EditorCanvas'
import EditorToolbar from './EditorToolbar'
import PropertiesPanel from './PropertiesPanel'
import Button from '@/components/ui/Button'

export default function EditorShell({
  product,
  variant,
}: {
  product: Product
  variant: ProductVariant
}) {
  const router = useRouter()
  const { setProduct, canvasState, resolutionWarning, isSaving } = useEditorStore()
  const { addItem, items } = useCartStore()

  useEffect(() => {
    setProduct(product, variant)
  }, [product, variant, setProduct])

  const subtotal = variant.precio_centavos
  const envio = calcEnvio('zona-central')
  const total = subtotal + envio

  function handleContinue() {
    addItem({
      variantId: variant.id,
      canvasState,
      variant,
      product,
      cantidad: 1,
    })
    router.push('/checkout')
  }

  return (
    <div className="h-screen flex flex-col bg-cream overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-3.5 bg-paper border-b border-line shrink-0">
        <div className="flex items-center gap-4">
          <Link href={`/productos/${product.slug}`} className="text-[14px] text-ink-soft flex items-center gap-1.5 hover:text-ink transition-colors">
            ← Volver
          </Link>
          <span className="font-display font-semibold text-[18px]">
            Editor · {product.nombre}
          </span>
          {variant && (
            <span className="text-[12px] text-ink-soft bg-cream px-2.5 py-1 rounded-full border border-line">
              {variant.nombre}
            </span>
          )}
        </div>
        <Button variant="primary" onClick={handleContinue} disabled={isSaving}>
          {isSaving ? 'Guardando…' : 'Continuar al pago →'}
        </Button>
      </div>

      {/* Resolution warning */}
      {resolutionWarning && (
        <div className="bg-[rgba(192,85,59,0.1)] border-b border-terra/30 px-6 py-2.5 text-[13px] text-terra-deep font-medium">
          ⚠️ {resolutionWarning}
        </div>
      )}

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Toolbar */}
        <EditorToolbar />

        {/* Canvas */}
        <EditorCanvas product={product} variant={variant} />

        {/* Properties panel */}
        <PropertiesPanel
          subtotal={subtotal}
          envio={envio}
          total={total}
          onContinue={handleContinue}
        />
      </div>
    </div>
  )
}
