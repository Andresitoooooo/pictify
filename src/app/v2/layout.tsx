import type { Metadata } from 'next'
import SmoothScroll from '@/components/v2/SmoothScroll'

export const metadata: Metadata = {
  title: 'PictiFy — momentos que se vuelven físicos',
  description:
    'Subí tus fotos, editalas y recibí impresiones, polaroids y mini-álbumes en 24–48h. Hecho en Guatemala.',
}

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <SmoothScroll>{children}</SmoothScroll>
}
