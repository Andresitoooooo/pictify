import type { Metadata } from 'next'
import { Fraunces, Hanken_Grotesk } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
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
    <html lang="es" className={`${fraunces.variable} ${hanken.variable}`}>
      <body>{children}</body>
    </html>
  )
}
