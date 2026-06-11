'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Número que cuenta hacia arriba al entrar al viewport (GSAP ScrollTrigger).
 */
export default function CountUp({
  to,
  prefix = '',
  suffix = '',
  decimals = 0,
  className,
}: {
  to: number
  prefix?: string
  suffix?: string
  decimals?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const node = ref.current
    if (!node) return

    const fmt = (v: number) =>
      prefix +
      v
        .toFixed(decimals)
        .replace(/\B(?=(\d{3})+(?!\d))/g, ',') +
      suffix

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      node.textContent = fmt(to)
      return
    }

    const obj = { v: 0 }
    const st = ScrollTrigger.create({
      trigger: node,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          v: to,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => {
            node.textContent = fmt(obj.v)
          },
        })
      },
    })

    return () => st.kill()
  }, [to, prefix, suffix, decimals])

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  )
}
