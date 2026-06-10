'use client'

import Link from 'next/link'
import Button from './Button'

interface TopbarProps {
  cartCount?: number
  rightAction?: React.ReactNode
}

export default function Topbar({ cartCount = 0, rightAction }: TopbarProps) {
  return (
    <header
      className="flex items-center justify-between px-6 md:px-12 py-5 sticky top-0 z-50 border-b border-line"
      style={{
        background: 'rgba(250,248,244,0.82)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <Link href="/" className="flex items-center gap-2 no-underline">
        <span
          className="w-[11px] h-[11px] rounded-full bg-terra inline-block"
          style={{ boxShadow: '0 0 0 4px rgba(255,92,52,0.18)' }}
        />
        <span className="font-serif font-semibold text-2xl tracking-tight text-ink">
          PictiFy
        </span>
        <span className="font-sans font-medium text-[10px] tracking-[0.18em] uppercase text-ink-soft bg-cream-2 px-2 py-1 rounded-full border border-line">
          by BTStudios
        </span>
      </Link>

      <nav className="hidden md:flex gap-8 text-sm font-medium text-ink-soft">
        <Link href="/productos" className="hover:text-ink transition-colors">
          Productos
        </Link>
        <a href="/#como-funciona" className="hover:text-ink transition-colors">Cómo funciona</a>
        <a href="/#inspiracion" className="hover:text-ink transition-colors">Inspiración</a>
      </nav>

      {rightAction ?? (
        <Link href="/productos">
          <Button variant="primary">Empezar</Button>
        </Link>
      )}
    </header>
  )
}
