'use client'

import { useRef } from 'react'
import { useEditorStore } from '@/store/editor'
import { validateImageResolution } from '@/lib/pricing'

const TOOLS = [
  {
    id: 'upload',
    label: 'Subir',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    ),
  },
  {
    id: 'adjust',
    label: 'Ajustes',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
        <circle cx={12} cy={12} r={9} />
        <path d="M12 3v18" />
      </svg>
    ),
  },
  {
    id: 'text',
    label: 'Texto',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
        <path d="M4 7V4h16v3M9 20h6M12 4v16" />
      </svg>
    ),
  },
  {
    id: 'frames',
    label: 'Marcos',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
        <rect x={3} y={3} width={18} height={18} rx={2} />
        <path d="M3 15l5-5 4 4 3-3 6 6" />
      </svg>
    ),
  },
]

export default function EditorToolbar() {
  const fileRef = useRef<HTMLInputElement>(null)
  const { setImageUrl, setResolutionWarning, variant } = useEditorStore()

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    const maxMB = 15
    if (file.size > maxMB * 1024 * 1024) {
      alert(`La imagen excede el límite de ${maxMB} MB.`)
      return
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/heic']
    if (!allowedTypes.includes(file.type)) {
      alert('Formato no soportado. Usá JPG, PNG o WebP.')
      return
    }

    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      setImageUrl(url)
      if (variant) {
        const check = validateImageResolution(img.width, img.height, variant.ancho_px, variant.alto_px)
        setResolutionWarning(check.ok ? null : check.message ?? null)
      }
    }
    img.src = url
    e.target.value = ''
  }

  return (
    <div className="w-[72px] md:w-[84px] bg-ink flex flex-col items-center pt-5 pb-4 gap-1.5 shrink-0">
      <input
        ref={fileRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/heic"
        className="hidden"
        onChange={handleFileChange}
      />
      {TOOLS.map((tool) => (
        <button
          key={tool.id}
          onClick={() => tool.id === 'upload' && fileRef.current?.click()}
          className="w-[58px] py-3 rounded-xl flex flex-col items-center gap-1.5 cursor-pointer text-[#a99c88] hover:text-white transition-colors duration-200 text-[10px] font-semibold tracking-wider bg-transparent border-none"
        >
          {tool.icon}
          {tool.label}
        </button>
      ))}
    </div>
  )
}
