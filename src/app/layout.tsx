import type { Metadata } from 'next'
import { Instrument_Serif, Hanken_Grotesk, Caveat } from 'next/font/google'
import './globals.css'

// Display / titulares / momentos emocionales
// Instrument Serif: peso único 400, con italic para énfasis editorial
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-nf-serif',
  display: 'swap',
})

// Cuerpo / UI / botones / labels — cargar solo los pesos usados
const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-nf-sans',
  display: 'swap',
})

// Acento manuscrito — solo captions de polaroid y micro-momentos emocionales
const caveat = Caveat({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-nf-accent',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'PictiFy — Impresiones fotográficas en 24–48h',
  description:
    'Subí tus fotos, editalas a tu gusto y recibí impresiones, polaroids y mini-álbumes en tu puerta. Hecho en Guatemala.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="es"
      className={`${instrumentSerif.variable} ${hankenGrotesk.variable} ${caveat.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
