'use client'

import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'
import { formatGTQ } from '@/lib/pricing'
import { CATALOG } from '@/lib/catalog-data'
import { V2_IMGS } from '@/lib/v2-images'

const BADGES: Record<string, string> = {
  'impresion-clasica': 'Clásico',
  'polaroid-retro': '★ Favorito',
  'mini-album': 'Premium',
}

export default function ProductsSlider() {
  const slides = CATALOG.map((p) => {
    const min = Math.min(...(p.variants ?? []).map((v) => v.precio_centavos))
    return {
      slug: p.slug,
      nombre: p.nombre,
      desc: p.descripcion,
      desde: formatGTQ(min),
      img: V2_IMGS.productos[p.slug],
      badge: BADGES[p.slug] ?? 'Nuevo',
    }
  })

  return (
    <Swiper
      modules={[Autoplay, Pagination, EffectCoverflow]}
      effect="coverflow"
      grabCursor
      centeredSlides
      loop
      slidesPerView={1.15}
      spaceBetween={20}
      autoplay={{ delay: 3800, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      coverflowEffect={{ rotate: 0, stretch: 0, depth: 120, modifier: 2, slideShadows: false }}
      breakpoints={{
        720: { slidesPerView: 2.1 },
        1080: { slidesPerView: 2.6 },
      }}
      className="!pb-14"
    >
      {slides.map((s) => (
        <SwiperSlide key={s.slug} className="!h-auto">
          <Link
            href={`/productos/${s.slug}`}
            className="group block relative rounded-[20px] overflow-hidden no-underline text-cream aspect-[4/5]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.img}
              alt={s.nombre}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(53,30,40,0.86) 0%, rgba(53,30,40,0.25) 45%, rgba(53,30,40,0.05) 100%)',
              }}
            />
            <span className="absolute top-4 left-4 font-accent text-[10px] tracking-[0.12em] uppercase bg-terra text-ink px-3 py-1.5 rounded-full">
              {s.badge}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h3 className="font-serif text-[26px] leading-tight mb-1.5">{s.nombre}</h3>
              <p className="text-[13px] text-cream/75 leading-snug mb-4 line-clamp-2">{s.desc}</p>
              <div className="flex items-center justify-between">
                <span className="font-accent text-[13px] tracking-wide">desde {s.desde}</span>
                <span className="text-[13px] font-semibold text-terra group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                  Verlo →
                </span>
              </div>
            </div>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
