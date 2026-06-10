'use client'

import { useEffect, useRef, useState } from 'react'
import type { Product, ProductVariant } from '@/types'
import { useEditorStore } from '@/store/editor'
import dynamic from 'next/dynamic'

const KonvaEditor = dynamic(() => import('./KonvaEditor'), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#FFFFFF,#E6E0D6)]">
      <div className="w-[366px] h-[450px] bg-white animate-pulse rounded-sm" style={{ boxShadow: '0 30px 60px rgba(53,30,40,0.18)' }} />
    </div>
  ),
})

export default function EditorCanvas({
  product,
  variant,
}: {
  product: Product
  variant: ProductVariant
}) {
  return (
    <div className="flex-1 relative overflow-hidden">
      <KonvaEditor product={product} variant={variant} />
    </div>
  )
}
