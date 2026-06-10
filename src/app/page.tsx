import Link from 'next/link'
import Topbar from '@/components/ui/Topbar'
import Button from '@/components/ui/Button'
import { HERO_IMGS, CARD_IMGS } from '@/lib/images'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Topbar />

      {/* Hero */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-20 grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
        <div>
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-terra mb-5">
            Hecho en Guatemala · Entrega en 24–48h
          </p>
          <h1
            className="font-serif leading-[0.98] tracking-tight mb-6"
            style={{ fontSize: 'clamp(42px, 5.2vw, 74px)' }}
          >
            Tus momentos,{' '}
            <em className="italic text-terra">en tus manos</em>{' '}
            en menos de dos días.
          </h1>
          <p className="text-[18px] leading-relaxed text-ink-soft max-w-[460px] mb-8 font-light">
            Subí tus fotos, editalas a tu gusto y recibí impresiones, polaroids y
            mini-álbumes en tu puerta. Sin filas, sin esperas de una semana.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/productos">
              <Button variant="primary" size="lg">Crear el mío</Button>
            </Link>
            <Link href="/productos/polaroid-retro">
              <Button variant="ghost" size="lg">Ver el editor</Button>
            </Link>
          </div>
          <p className="text-[13px] text-ink-soft mt-5 flex items-center gap-2">
            <span>📦</span>
            <span>
              <strong className="text-ink">+312 millones</strong> de polaroids se
              imprimieron en el mundo en 2024. Lo análogo volvió.
            </span>
          </p>
        </div>

        {/* Collage */}
        <div className="relative h-[420px] md:h-[520px]">
          <PolaroidFrame
            positioning="absolute top-[10px] left-[30px] w-[200px] h-[250px] md:w-[230px] md:h-[280px]"
            rotate="-6deg"
            zIndex={3}
            caption="el concierto"
            imgSrc={HERO_IMGS.concierto}
            hasTape
          />
          <PolaroidFrame
            positioning="absolute top-[60px] right-[20px] w-[175px] h-[220px] md:w-[200px] md:h-[248px]"
            rotate="5deg"
            zIndex={2}
            caption="nosotros"
            imgSrc={HERO_IMGS.cita}
          />
          <PolaroidFrame
            positioning="absolute bottom-0 left-[100px] w-[190px] h-[235px] md:w-[215px] md:h-[262px]"
            rotate="3deg"
            zIndex={4}
            caption="nuestra boda"
            imgSrc={HERO_IMGS.boda}
            imgPosition="top"
          />
        </div>
      </section>

      {/* Pillars */}
      <section id="como-funciona" className="max-w-[1280px] mx-auto px-6 md:px-12 py-12 border-t border-line grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          {
            num: '01 / Velocidad',
            title: 'Listo en 24–48 horas',
            body: 'Mientras otros tardan 5 a 7 días, nosotros imprimimos y entregamos en la capital en menos de dos días.',
          },
          {
            num: '02 / Experiencia',
            title: 'Editor pensado para el celular',
            body: 'Recortá, ajustá, agregá filtros y texto desde tu teléfono. Vista previa real de cómo se verá impreso.',
          },
          {
            num: '03 / Curaduría',
            title: 'Pocos productos, bien hechos',
            body: 'No vendemos de todo. Tres formatos elegidos para que cada entrega se sienta especial.',
          },
        ].map((p) => (
          <div key={p.num}>
            <span className="font-serif text-[15px] text-terra block mb-3">
              {p.num}
            </span>
            <h3 className="font-serif text-[22px] mb-2 tracking-tight">
              {p.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-ink-soft">{p.body}</p>
          </div>
        ))}
      </section>

      {/* Showcase */}
      <section id="inspiracion" className="max-w-[1280px] mx-auto px-6 md:px-12 pb-24">
        <div className="text-center mb-12">
          <h2 className="font-serif text-[38px] md:text-[42px] tracking-tight mb-3">
            Elegí tu formato
          </h2>
          <p className="text-ink-soft text-[16px]">
            Tres maneras de volver físico lo que vivís en digital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProductCard
            href="/productos/impresion-clasica"
            badge="Clásico"
            name="Impresión clásica"
            desc="Tus fotos de siempre, en papel mate o brillante."
            price="desde Q5"
            time="24–48h"
            imgSrc={CARD_IMGS.print}
          />
          <ProductCard
            href="/productos/polaroid-retro"
            badge="★ Favorito"
            name="Polaroid retro"
            desc="El formato instantáneo con marco blanco para escribir."
            price="pack desde Q60"
            time="24–48h"
            imgSrc={CARD_IMGS.polaroid}
          />
          <ProductCard
            href="/productos/mini-album"
            badge="Premium"
            name="Mini-álbum de bolsillo"
            desc="20 a 40 páginas para contar toda una historia."
            price="desde Q180"
            time="3–5 días"
            imgSrc={CARD_IMGS.album}
          />
        </div>
      </section>

      <footer className="text-center py-10 text-[12px] text-ink-soft border-t border-line">
        Proyecto BTStudios × Optima Studio Corp · 2026 · PictiFy
      </footer>
    </div>
  )
}

function PolaroidFrame({
  positioning,
  rotate,
  zIndex,
  caption,
  imgSrc,
  imgPosition = 'center',
  hasTape = false,
}: {
  positioning: string
  rotate: string
  zIndex: number
  caption: string
  imgSrc: string
  imgPosition?: 'center' | 'top'
  hasTape?: boolean
}) {
  return (
    <div style={{ position: 'absolute' }} className={positioning}>
      <div
        className="relative w-full h-full bg-white p-3 pb-10 rounded-sm"
        style={{
          transform: `rotate(${rotate})`,
          zIndex,
          boxShadow: '0 18px 40px rgba(53,30,40,0.14)',
        }}
      >
        {hasTape && (
          <div
            className="absolute -top-3 left-1/2 w-16 h-5 rounded-sm"
            style={{
              background: 'rgba(255,92,52,0.22)',
              transform: 'translateX(-50%) rotate(-3deg)',
            }}
          />
        )}
        <div
          className="w-full rounded-sm overflow-hidden"
          style={{ aspectRatio: '1/1' }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgSrc}
            alt={caption}
            className="w-full h-full object-cover"
            style={{ objectPosition: imgPosition === 'top' ? 'center 20%' : 'center center' }}
          />
        </div>
        <span className="absolute bottom-3 left-0 right-0 text-center font-accent text-[13px] text-ink-soft">
          {caption}
        </span>
      </div>
    </div>
  )
}

function ProductCard({
  href,
  badge,
  name,
  desc,
  price,
  time,
  imgSrc,
}: {
  href: string
  badge: string
  name: string
  desc: string
  price: string
  time: string
  imgSrc: string
}) {
  return (
    <Link
      href={href}
      className="block bg-paper border border-line rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:border-terra no-underline text-ink"
      style={{ boxShadow: 'none' }}
    >
      <div
        className="h-[230px] relative flex items-center justify-center overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imgSrc}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(53,30,40,0.25)' }} />
        <span className="absolute top-3.5 left-3.5 bg-[rgba(255,255,255,0.92)] text-[11px] font-bold tracking-[0.08em] uppercase px-3 py-1.5 rounded-full text-ink z-10">
          {badge}
        </span>
        <div
          className="bg-white p-2.5 pb-8 rounded-sm relative z-10"
          style={{
            boxShadow: '0 10px 24px rgba(53,30,40,0.2)',
            transform: 'rotate(-3deg)',
          }}
        >
          <div className="w-28 h-28 bg-white/40 rounded-sm" />
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-serif text-[22px] mb-1.5">{name}</h3>
        <p className="text-[14px] text-ink-soft leading-snug mb-4 min-h-[42px]">{desc}</p>
        <div className="flex justify-between items-center pt-3.5 border-t border-line">
          <span className="font-serif text-[20px]">{price}</span>
          <span className="text-[12px] font-semibold text-sage bg-[rgba(174,184,160,0.12)] px-2.5 py-1 rounded-full">
            {time}
          </span>
        </div>
      </div>
    </Link>
  )
}
