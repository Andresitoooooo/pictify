import type { Metadata } from 'next'
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

// Display / titulares — Bricolage Grotesque (variable, pesos altos para impacto)
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-nf-display',
  display: 'swap',
})

// Cuerpo / UI / botones / formularios — Inter
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-nf-body',
  display: 'swap',
})

// Labels, números de cuadro 01/02/03, captions de contact-sheet — JetBrains Mono
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-nf-mono',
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
      className={`${bricolage.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
