'use client'

import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Parallax sobre scroll (GSAP ScrollTrigger scrub).
 * El elemento hijo debe ser más alto que su contenedor (overflow-hidden)
 * para que el desplazamiento se note sin dejar huecos.
 */
export default function Parallax({
  children,
  amount = 80,
  className,
}: {
  children: ReactNode
  /** desplazamiento total en px a lo largo del recorrido */
  amount?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    gsap.registerPlugin(ScrollTrigger)
    const el = ref.current
    if (!el) return

    const tween = gsap.fromTo(
      el,
      { y: -amount },
      {
        y: amount,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    )

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [amount])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
