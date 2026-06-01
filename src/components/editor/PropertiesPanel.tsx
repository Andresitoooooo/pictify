'use client'

import { useEditorStore } from '@/store/editor'
import { formatGTQ } from '@/lib/pricing'
import Button from '@/components/ui/Button'

const FILTERS = [
  { id: 'none',   label: 'Original', bg: 'linear-gradient(135deg,#e8a87c,#bf5238)' },
  { id: 'warm',   label: 'Cálido',   bg: 'linear-gradient(135deg,#f0b07a,#d06a2c)' },
  { id: 'mono',   label: 'B/N',      bg: 'linear-gradient(135deg,#bdb6ab,#5c564d)' },
  { id: 'faded',  label: 'Desvaído', bg: 'linear-gradient(135deg,#e3cdb4,#b89a7d)' },
  { id: 'cool',   label: 'Frío',     bg: 'linear-gradient(135deg,#a9b8b0,#5d7368)' },
  { id: 'film35', label: 'Film 35',  bg: 'linear-gradient(135deg,#d9a98a,#8a5a48)' },
]

export default function PropertiesPanel({
  subtotal,
  envio,
  total,
  onContinue,
}: {
  subtotal: number
  envio: number
  total: number
  onContinue: () => void
}) {
  const {
    canvasState,
    setFilter,
    setBrightness,
    setContrast,
    setSaturation,
    setCaption,
  } = useEditorStore()

  const { filter, brightness, contrast, saturation, caption } = canvasState

  return (
    <div
      className="hidden md:flex flex-col w-[300px] shrink-0 bg-paper border-l border-line overflow-y-auto"
    >
      <div className="p-5 flex-1">
        {/* Filters */}
        <p className="text-[13px] font-bold tracking-[0.08em] uppercase text-ink-soft mb-4">
          Filtro
        </p>
        <div className="grid grid-cols-3 gap-2.5 mb-6">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className="cursor-pointer text-center bg-transparent border-none p-0"
            >
              <div
                className="h-[58px] rounded-[9px] mb-1.5 border-2 transition-colors duration-200"
                style={{
                  background: f.bg,
                  borderColor: filter === f.id ? '#C0553B' : 'transparent',
                }}
              />
              <span className="text-[11px] font-semibold text-ink-soft">{f.label}</span>
            </button>
          ))}
        </div>

        {/* Adjustments */}
        <p className="text-[13px] font-bold tracking-[0.08em] uppercase text-ink-soft mb-4">
          Ajustes
        </p>
        <SliderRow
          label="Brillo"
          value={brightness}
          onChange={setBrightness}
          min={-50}
          max={50}
        />
        <SliderRow
          label="Contraste"
          value={contrast}
          onChange={setContrast}
          min={-50}
          max={50}
        />
        <SliderRow
          label="Saturación"
          value={saturation}
          onChange={setSaturation}
          min={-50}
          max={50}
        />

        {/* Caption */}
        <p className="text-[13px] font-bold tracking-[0.08em] uppercase text-ink-soft mb-3 mt-5">
          Texto / Caption
        </p>
        <input
          type="text"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="tu momento ☀"
          maxLength={40}
          className="w-full px-3.5 py-3 border border-line rounded-xl bg-cream text-ink font-display italic text-[15px] focus:outline-none focus:border-terra transition-colors"
        />
      </div>

      {/* Footer with pricing */}
      <div className="p-5 border-t border-line">
        <div className="flex justify-between text-[14px] text-ink-soft mb-2">
          <span>Subtotal</span>
          <span>{formatGTQ(subtotal)}</span>
        </div>
        <div className="flex justify-between text-[14px] text-ink-soft mb-1">
          <span>Envío est.</span>
          <span>{formatGTQ(envio)}</span>
        </div>
        <div className="flex justify-between font-display text-[20px] font-semibold text-ink mt-2.5">
          <span>Total</span>
          <span>{formatGTQ(total)}</span>
        </div>
        <Button variant="primary" size="lg" className="w-full mt-4" onClick={onContinue}>
          Continuar →
        </Button>
      </div>
    </div>
  )
}

function SliderRow({
  label,
  value,
  onChange,
  min,
  max,
}: {
  label: string
  value: number
  onChange: (v: number) => void
  min: number
  max: number
}) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-[13px] font-medium text-ink-soft mb-1.5">
        <label>{label}</label>
        <span>{value > 0 ? `+${value}` : value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1 rounded-full appearance-none cursor-pointer"
        style={{ accentColor: '#C0553B' }}
      />
    </div>
  )
}
