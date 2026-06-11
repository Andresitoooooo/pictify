'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, FreeMode } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/free-mode'
import { V2_IMGS } from '@/lib/v2-images'

const CAPTIONS = ['el concierto', 'la cita', 'la boda', 'nosotros', 'el viaje', 'en casa']

/**
 * Marquee horizontal continuo de momentos (contact-sheet vibe), estilo
 * la sección Community de units.gr. Swiper en modo libre + autoplay lineal.
 */
export default function MomentsGallery() {
  const photos = [...V2_IMGS.moments, ...V2_IMGS.moments]

  return (
    <Swiper
      modules={[Autoplay, FreeMode]}
      slidesPerView="auto"
      spaceBetween={18}
      loop
      freeMode={{ enabled: true, momentum: false }}
      speed={5200}
      autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: true }}
      allowTouchMove
      className="!overflow-visible"
    >
      {photos.map((src, i) => (
        <SwiperSlide key={i} className="!w-[210px] md:!w-[250px]">
          <figure
            className="bg-white p-2.5 pb-9 rounded-sm shadow-[0_18px_40px_rgba(53,30,40,0.16)]"
            style={{ transform: `rotate(${i % 2 ? 2.2 : -2.2}deg)` }}
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={CAPTIONS[i % CAPTIONS.length]}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="text-center font-accent text-[12px] text-ink-soft pt-2">
              {CAPTIONS[i % CAPTIONS.length]}
            </figcaption>
          </figure>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
