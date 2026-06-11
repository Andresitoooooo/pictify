'use client'

import dynamic from 'next/dynamic'
import animationData from './scroll-cue.json'

// lottie-react usa lottie-web (toca el DOM): se carga solo en cliente.
const Lottie = dynamic(() => import('lottie-react'), { ssr: false })

/**
 * Indicador de scroll con micro-animación Lottie (punto que rebota).
 */
export default function ScrollCue() {
  return (
    <div className="flex flex-col items-center gap-2 select-none">
      <div className="w-[34px] h-[52px] rounded-full border border-cream/40 flex items-start justify-center overflow-hidden">
        <Lottie
          animationData={animationData}
          loop
          autoplay
          style={{ width: 120, height: 40, marginTop: -2 }}
        />
      </div>
      <span className="font-accent text-[10px] tracking-[0.25em] uppercase text-cream/60">
        Scroll
      </span>
    </div>
  )
}
