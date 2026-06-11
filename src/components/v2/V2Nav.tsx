'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const LINKS = [
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#formatos', label: 'Formatos' },
  { href: '#momentos', label: 'Momentos' },
  { href: '#nosotros', label: 'Nosotros' },
]

/**
 * Nav transparente sobre el hero que se vuelve sólido al hacer scroll.
 * Lenis actualiza el scroll nativo, así que window.scrollY funciona.
 */
export default function V2Nav() {
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-500"
      style={{
        background: solid ? 'rgba(250,248,244,0.85)' : 'transparent',
        backdropFilter: solid ? 'blur(12px)' : 'none',
        borderBottom: solid ? '1px solid var(--color-line)' : '1px solid transparent',
      }}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 h-[68px] flex items-center justify-between">
        <Link href="/v2" className="flex items-center gap-2 no-underline">
          <span
            className="w-[11px] h-[11px] rounded-full bg-terra inline-block"
            style={{ boxShadow: '0 0 0 4px rgba(255,92,52,0.18)' }}
          />
          <span
            className="font-serif font-bold text-[22px] tracking-tight transition-colors duration-500"
            style={{ color: solid ? 'var(--color-ink)' : '#FAF8F4' }}
          >
            PictiFy
          </span>
        </Link>

        <nav className="hidden md:flex gap-8 text-[13px] font-medium">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="transition-colors duration-500 hover:text-terra"
              style={{ color: solid ? 'var(--color-ink-soft)' : 'rgba(250,248,244,0.85)' }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <Link
          href="/productos"
          className="bg-terra text-ink font-sans font-semibold text-[13px] px-5 py-2.5 rounded-full hover:bg-terra-deep transition-colors no-underline"
        >
          Empezar
        </Link>
      </div>
    </header>
  )
}
