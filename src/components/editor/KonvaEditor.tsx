'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import { Stage, Layer, Image as KonvaImage, Rect, Text, Transformer } from 'react-konva'
import type { Product, ProductVariant } from '@/types'
import { useEditorStore } from '@/store/editor'

const FILTER_CONFIGS: Record<string, { brightness: number; saturation: number; contrast: number; hue?: number }> = {
  none:    { brightness: 0,    saturation: 0,  contrast: 0 },
  warm:    { brightness: 0.05, saturation: 0.2, contrast: 0.05, hue: 15 },
  mono:    { brightness: 0,    saturation: -1,  contrast: 0.1 },
  faded:   { brightness: 0.1,  saturation: -0.3, contrast: -0.1 },
  cool:    { brightness: 0,    saturation: 0.1, contrast: 0,   hue: -20 },
  film35:  { brightness: -0.05, saturation: 0.15, contrast: 0.2, hue: 5 },
}

// Canvas display size (screen pixels)
const DISPLAY_W = 340
const DISPLAY_H = 420

export default function KonvaEditor({
  product,
  variant,
}: {
  product: Product
  variant: ProductVariant
}) {
  const { canvasState, setImageTransform } = useEditorStore()
  const { imageUrl, caption, filter, brightness, contrast, saturation, imageTransform } = canvasState

  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [zoom, setZoom] = useState(100)
  const imgRef = useRef<any>(null)
  const trRef = useRef<any>(null)
  const stageRef = useRef<any>(null)

  // Load image
  useEffect(() => {
    if (!imageUrl) { setImage(null); return }
    const img = new window.Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => setImage(img)
    img.src = imageUrl
  }, [imageUrl])

  // Attach transformer
  useEffect(() => {
    if (image && imgRef.current && trRef.current) {
      trRef.current.nodes([imgRef.current])
      trRef.current.getLayer()?.batchDraw()
    }
  }, [image])

  // Build Konva filters from store state
  const filters: any[] = []

  // We apply adjustments as inline filter CSS on wrapper (simpler for MVP demo)
  const filterConfig = FILTER_CONFIGS[filter] ?? FILTER_CONFIGS.none
  const totalBrightness = 1 + filterConfig.brightness + brightness / 100
  const totalContrast = 1 + filterConfig.contrast + contrast / 100
  const totalSaturation = 1 + filterConfig.saturation + saturation / 100

  const cssFilter = [
    `brightness(${totalBrightness.toFixed(2)})`,
    `contrast(${totalContrast.toFixed(2)})`,
    `saturate(${totalSaturation.toFixed(2)})`,
    filterConfig.hue ? `hue-rotate(${filterConfig.hue}deg)` : '',
  ]
    .filter(Boolean)
    .join(' ')

  // Polaroid frame dimensions
  const frameW = DISPLAY_W + 36
  const frameH = DISPLAY_H + 36 + 64 // top/sides padding + bottom space for caption

  const scaleX = zoom / 100
  const scaleY = zoom / 100

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative"
      style={{
        background: 'radial-gradient(circle at 50% 40%, #fbf6ec, #ecdfca)',
      }}
    >
      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          backgroundImage: 'radial-gradient(#E2D6C2 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* Polaroid frame */}
      <div
        className="relative z-10 transition-transform duration-200"
        style={{ transform: `scale(${scaleX})`, transformOrigin: 'center center' }}
      >
        <div
          className="bg-white relative"
          style={{
            padding: '18px 18px 64px',
            boxShadow: '0 30px 60px rgba(39,32,25,0.18)',
            borderRadius: 3,
            width: frameW,
          }}
        >
          {/* Photo area */}
          <div
            className="overflow-hidden relative"
            style={{ width: DISPLAY_W, height: DISPLAY_H, filter: cssFilter }}
          >
            {image ? (
              <Stage width={DISPLAY_W} height={DISPLAY_H} ref={stageRef}>
                <Layer>
                  {/* Background */}
                  <Rect width={DISPLAY_W} height={DISPLAY_H} fill="#e8c9a0" />
                  <KonvaImage
                    ref={imgRef}
                    image={image}
                    x={imageTransform.x}
                    y={imageTransform.y}
                    scaleX={imageTransform.scaleX}
                    scaleY={imageTransform.scaleY}
                    rotation={imageTransform.rotation}
                    draggable
                    onDragEnd={(e) => {
                      setImageTransform({ x: e.target.x(), y: e.target.y() })
                    }}
                    onTransformEnd={(e) => {
                      const node = e.target
                      setImageTransform({
                        x: node.x(),
                        y: node.y(),
                        scaleX: node.scaleX(),
                        scaleY: node.scaleY(),
                        rotation: node.rotation(),
                      })
                    }}
                  />
                  <Transformer
                    ref={trRef}
                    boundBoxFunc={(oldBox, newBox) => {
                      if (newBox.width < 30 || newBox.height < 30) return oldBox
                      return newBox
                    }}
                  />
                </Layer>
              </Stage>
            ) : (
              <div
                className="w-full h-full flex flex-col items-center justify-center gap-3 cursor-pointer"
                style={{ background: 'linear-gradient(135deg,#e8c9a0,#cf9a6a)' }}
              >
                <svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={1.5}>
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1={12} y1={3} x2={12} y2={15} />
                </svg>
                <p className="text-white/70 text-[13px] font-medium text-center px-4">
                  Usá el botón "Subir"<br />para agregar tu foto
                </p>
              </div>
            )}
          </div>

          {/* Caption */}
          <div className="absolute bottom-4 left-0 right-0 text-center">
            <span
              className="font-display italic text-[18px]"
              style={{ color: '#42382e' }}
            >
              {caption || 'tu momento ☀'}
            </span>
          </div>
        </div>
      </div>

      {/* Zoom controls */}
      <div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-paper border border-line rounded-full px-2 py-1.5 flex items-center gap-1 z-20"
        style={{ boxShadow: '0 6px 18px rgba(39,32,25,0.12)' }}
      >
        <button
          className="w-7 h-7 rounded-full flex items-center justify-center text-[17px] text-ink hover:bg-cream transition-colors border-none bg-transparent cursor-pointer"
          onClick={() => setZoom((z) => Math.max(60, z - 10))}
        >
          −
        </button>
        <span className="text-[13px] font-semibold px-2 min-w-[54px] text-center">{zoom}%</span>
        <button
          className="w-7 h-7 rounded-full flex items-center justify-center text-[17px] text-ink hover:bg-cream transition-colors border-none bg-transparent cursor-pointer"
          onClick={() => setZoom((z) => Math.min(160, z + 10))}
        >
          +
        </button>
      </div>
    </div>
  )
}
