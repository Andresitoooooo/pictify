import Link from 'next/link'
import V2Nav from '@/components/v2/V2Nav'
import ScrollCue from '@/components/v2/ScrollCue'
import Reveal from '@/components/v2/Reveal'
import Parallax from '@/components/v2/Parallax'
import CountUp from '@/components/v2/CountUp'
import ProductsSlider from '@/components/v2/ProductsSlider'
import MomentsGallery from '@/components/v2/MomentsGallery'
import { V2_IMGS } from '@/lib/v2-images'

const PASOS = [
  { n: '01', t: 'Subí tus fotos', d: 'Desde el celular, en segundos. Tus recuerdos digitales listos para volverse físicos.' },
  { n: '02', t: 'Editá a tu gusto', d: 'Recortá, ajustá, agregá filtros y texto. Vista previa real de cómo se verá impreso.' },
  { n: '03', t: 'Recibilo en tu puerta', d: 'Imprimimos en calidad de laboratorio y entregamos en la capital en 24–48h.' },
]

const STATS = [
  { to: 312, prefix: '+', suffix: 'M', label: 'polaroids impresas en el mundo en 2024' },
  { to: 48, suffix: 'h', label: 'entrega máxima en la capital' },
  { to: 300, suffix: ' DPI', label: 'calidad de laboratorio garantizada' },
  { to: 100, suffix: '%', label: 'hecho en Guatemala' },
]

const INCLUYE = [
  { i: '⚡', t: 'Velocidad real', d: '24–48h mientras otros tardan una semana.' },
  { i: '📱', t: 'Editor móvil', d: 'Pensado para tu teléfono, sin apps que bajar.' },
  { i: '🔬', t: 'Calidad de laboratorio', d: 'Papel premium, color fiel, 300 DPI.' },
  { i: '🚚', t: 'Entrega a domicilio', d: 'A tu puerta, sin filas ni esperas.' },
  { i: '🔒', t: 'Pago seguro', d: 'Tarjeta o transferencia vía Recurrente.' },
  { i: '✨', t: 'Sin mínimos', d: 'Desde una sola foto. Vos decidís.' },
]

const CAPACIDADES = [
  { i: '🖼️', t: 'Mate o brillante' },
  { i: '🎛️', t: 'Filtros con preview' },
  { i: '✍️', t: 'Texto y notas' },
  { i: '🔲', t: 'Recorte y encuadre' },
  { i: '📐', t: '300 DPI garantizado' },
  { i: '🎞️', t: 'Marco polaroid' },
  { i: '📖', t: 'Mini-álbum' },
  { i: '⏱️', t: 'Listo en 24–48h' },
]

const PILARES = [
  { k: 'Por las personas', d: 'Cada entrega es un momento que vuelve a tus manos. Diseñamos para esa emoción, no para el catálogo.' },
  { k: 'Por diseño', d: 'Pocos formatos, elegidos con intención. No vendemos de todo: vendemos bien lo que importa.' },
  { k: 'Con cuidado', d: 'Papel premium, color calibrado y revisión humana antes de imprimir. El detalle se nota al tacto.' },
]

export default function V2Home() {
  return (
    <div className="bg-cream text-ink overflow-x-hidden">
      <V2Nav />

      {/* ─── HERO full-bleed ─────────────────────────────── */}
      <section className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink">
        <Parallax amount={70} className="absolute inset-x-0 -top-[8%] h-[116%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={V2_IMGS.hero} alt="" className="w-full h-full object-cover" />
        </Parallax>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(53,30,40,0.55) 0%, rgba(53,30,40,0.35) 40%, rgba(53,30,40,0.78) 100%)',
          }}
        />

        <div className="relative z-10 h-full max-w-[1320px] mx-auto px-6 md:px-10 flex flex-col justify-center">
          <Reveal>
            <p className="font-accent text-[11px] tracking-[0.28em] uppercase text-terra mb-6">
              Hecho en Guatemala · Entrega en 24–48h
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1
              className="font-serif text-cream leading-[0.96] tracking-tight max-w-[16ch]"
              style={{ fontSize: 'clamp(44px, 7vw, 104px)' }}
            >
              Tus momentos, <span className="text-terra">fuera de la pantalla.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="text-cream/80 text-[18px] md:text-[20px] leading-relaxed max-w-[48ch] mt-7 font-light">
              Subí tus fotos, editalas a tu gusto y recibí impresiones, polaroids y
              mini-álbumes en tu puerta. Sin filas, sin esperas de una semana.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="flex flex-wrap gap-4 mt-9">
              <Link
                href="/productos"
                className="bg-terra text-ink font-sans font-semibold text-[15px] px-8 py-4 rounded-full hover:bg-terra-deep transition-colors no-underline"
              >
                Crear el mío
              </Link>
              <a
                href="#formatos"
                className="border border-cream/50 text-cream font-sans font-semibold text-[15px] px-8 py-4 rounded-full hover:bg-cream hover:text-ink transition-colors no-underline"
              >
                Ver formatos
              </a>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10">
          <ScrollCue />
        </div>
      </section>

      {/* ─── STATS con count-up ──────────────────────────── */}
      <section className="bg-ink text-cream">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-14 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {STATS.map((s) => (
            <Reveal key={s.label} className="text-center lg:text-left">
              <div className="font-serif text-terra text-[44px] md:text-[58px] leading-none tracking-tight">
                <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <p className="text-cream/65 text-[13px] leading-snug mt-3 max-w-[26ch] mx-auto lg:mx-0">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─── CÓMO FUNCIONA ───────────────────────────────── */}
      <section id="como-funciona" className="max-w-[1320px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="grid lg:grid-cols-[1fr_0.9fr] gap-14 lg:gap-20 items-center">
          <div>
            <Reveal>
              <p className="font-accent text-[11px] tracking-[0.26em] uppercase text-terra mb-4">
                Cómo funciona
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[38px] md:text-[52px] tracking-tight leading-[1.02] mb-12 max-w-[16ch]">
                Tres pasos entre tu galería y tu mano.
              </h2>
            </Reveal>
            <div className="flex flex-col gap-9">
              {PASOS.map((p, i) => (
                <Reveal key={p.n} delay={i * 0.08}>
                  <div className="flex gap-6 items-start border-t border-line pt-7">
                    <span className="font-accent text-terra text-[15px] pt-1 shrink-0">{p.n}</span>
                    <div>
                      <h3 className="font-serif text-[24px] tracking-tight mb-1.5">{p.t}</h3>
                      <p className="text-ink-soft text-[15px] leading-relaxed max-w-[46ch]">{p.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="relative h-[420px] md:h-[560px] rounded-[24px] overflow-hidden">
              <Parallax amount={50} className="absolute inset-x-0 -top-[10%] h-[120%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={V2_IMGS.proceso} alt="" className="w-full h-full object-cover" />
              </Parallax>
              <div className="absolute inset-0" style={{ background: 'rgba(53,30,40,0.12)' }} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── TODO INCLUIDO ───────────────────────────────── */}
      <section className="bg-cream-2 border-y border-line">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-24 md:py-32 grid lg:grid-cols-[0.85fr_1fr] gap-14 lg:gap-20 items-center">
          <Reveal>
            <div className="relative h-[440px] md:h-[600px] rounded-[24px] overflow-hidden order-2 lg:order-1">
              <Parallax amount={55} className="absolute inset-x-0 -top-[10%] h-[120%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={V2_IMGS.inclusive} alt="" className="w-full h-full object-cover" />
              </Parallax>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="font-accent text-[11px] tracking-[0.26em] uppercase text-terra mb-4">
                Todo incluido
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[38px] md:text-[52px] tracking-tight leading-[1.02] mb-10 max-w-[18ch]">
                Sin letras chiquitas. Sin sorpresas.
              </h2>
            </Reveal>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
              {INCLUYE.map((f, i) => (
                <Reveal key={f.t} delay={i * 0.06}>
                  <div>
                    <span className="text-[26px]">{f.i}</span>
                    <h3 className="font-serif text-[20px] tracking-tight mt-2 mb-1">{f.t}</h3>
                    <p className="text-ink-soft text-[14px] leading-relaxed">{f.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FORMATOS: capacidades + slider ──────────────── */}
      <section id="formatos" className="max-w-[1320px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="text-center max-w-[640px] mx-auto mb-14">
          <Reveal>
            <p className="font-accent text-[11px] tracking-[0.26em] uppercase text-terra mb-4">
              Tus formatos
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-serif text-[40px] md:text-[58px] tracking-tight leading-[1.0] mb-4">
              Tres maneras de volver físico lo digital.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-ink-soft text-[17px] leading-relaxed">
              Elegí el formato, nosotros nos encargamos del resto.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <ProductsSlider />
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 mt-16">
          {CAPACIDADES.map((c, i) => (
            <Reveal key={c.t} delay={i * 0.04}>
              <div className="bg-paper border border-line rounded-2xl px-5 py-6 text-center hover:border-terra hover:-translate-y-1 transition-all duration-300 h-full">
                <span className="text-[26px] block mb-2">{c.i}</span>
                <span className="font-accent text-[11px] tracking-wide uppercase text-ink-soft">{c.t}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─── MOMENTOS: marquee ───────────────────────────── */}
      <section id="momentos" className="py-24 md:py-32 bg-ink text-cream overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 mb-14">
          <Reveal>
            <p className="font-accent text-[11px] tracking-[0.26em] uppercase text-terra mb-4">
              Momentos reales
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-serif text-[40px] md:text-[58px] tracking-tight leading-[1.0] max-w-[20ch]">
              Lo análogo volvió. Y se siente.
            </h2>
          </Reveal>
        </div>
        <MomentsGallery />
      </section>

      {/* ─── NOSOTROS: pilares ───────────────────────────── */}
      <section id="nosotros" className="max-w-[1320px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <Reveal>
          <p className="font-accent text-[11px] tracking-[0.26em] uppercase text-terra mb-4">
            Qué nos define
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-serif text-[38px] md:text-[52px] tracking-tight leading-[1.02] mb-16 max-w-[20ch]">
            Hecho para las personas, no para el catálogo.
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-10 md:gap-14">
          {PILARES.map((p, i) => (
            <Reveal key={p.k} delay={i * 0.1}>
              <div className="border-t-2 border-terra pt-6">
                <h3 className="font-serif text-[26px] tracking-tight mb-3">{p.k}</h3>
                <p className="text-ink-soft text-[15px] leading-relaxed">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─── CTA band ────────────────────────────────────── */}
      <section className="px-6 md:px-10 pb-24">
        <Reveal>
          <div className="max-w-[1320px] mx-auto rounded-[28px] bg-terra px-8 md:px-16 py-16 md:py-24 text-center relative overflow-hidden">
            <h2 className="font-serif text-ink text-[38px] md:text-[64px] tracking-tight leading-[1.0] mb-6 max-w-[18ch] mx-auto">
              Volvé físico tu próximo momento.
            </h2>
            <p className="text-ink/75 text-[17px] mb-9 max-w-[44ch] mx-auto">
              En menos de dos días lo tenés en tu puerta. Empezá con una sola foto.
            </p>
            <Link
              href="/productos"
              className="inline-block bg-ink text-cream font-sans font-semibold text-[16px] px-10 py-4 rounded-full hover:bg-ink-soft transition-colors no-underline"
            >
              Crear el mío →
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ─── FOOTER ──────────────────────────────────────── */}
      <footer className="bg-ink text-cream">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-16">
          <div className="flex flex-col md:flex-row justify-between gap-10 pb-12 border-b border-cream/10">
            <div className="max-w-[34ch]">
              <span className="font-serif font-bold text-[28px] tracking-tight">PictiFy</span>
              <p className="text-cream/55 text-[14px] leading-relaxed mt-3">
                Impresiones fotográficas, polaroids y mini-álbumes en 24–48h. Hecho en Guatemala.
              </p>
            </div>
            <nav className="flex gap-14">
              <div className="flex flex-col gap-2.5">
                <span className="font-accent text-[10px] tracking-[0.22em] uppercase text-cream/40 mb-1">Producto</span>
                <Link href="/productos" className="text-cream/75 text-[14px] hover:text-terra transition-colors no-underline">Formatos</Link>
                <a href="#como-funciona" className="text-cream/75 text-[14px] hover:text-terra transition-colors no-underline">Cómo funciona</a>
                <a href="#momentos" className="text-cream/75 text-[14px] hover:text-terra transition-colors no-underline">Momentos</a>
              </div>
              <div className="flex flex-col gap-2.5">
                <span className="font-accent text-[10px] tracking-[0.22em] uppercase text-cream/40 mb-1">Empezar</span>
                <Link href="/productos" className="text-cream/75 text-[14px] hover:text-terra transition-colors no-underline">Crear el mío</Link>
                <Link href="/v2" className="text-cream/75 text-[14px] hover:text-terra transition-colors no-underline">Inicio</Link>
              </div>
            </nav>
          </div>
          <div className="flex flex-col md:flex-row justify-between gap-4 pt-7 text-cream/40 text-[12px]">
            <span>Proyecto BTStudios × Optima Studio Corp · 2026</span>
            <span className="font-accent tracking-wide">Made with film grain & care</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
