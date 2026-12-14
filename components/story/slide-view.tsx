'use client'
import type { Slide, El } from '@/lib/slides'
export const W = 360
export const H = 640
const fam = (el: El, theme: any) => `"${el.font === 'heading' ? theme?.headingFont || 'Playfair Display' : theme?.bodyFont || 'Inter'}", system-ui, sans-serif`

export function SlideView({ slide, theme, selectedId, onDown }: { slide: Slide; theme: any; selectedId?: string | null; onDown?: (e: React.PointerEvent, el: El) => void }) {
  return (
    <div style={{ width: W, height: H, background: slide.background.value, position: 'relative', overflow: 'hidden', borderRadius: 28 }}>
      {slide.elements.map((el) => {
        const base: React.CSSProperties = { position: 'absolute', left: el.x, top: el.y, touchAction: 'none', cursor: onDown ? 'grab' : 'default', userSelect: 'none', outline: selectedId === el.id ? '1.5px dashed #D4AF37' : 'none', outlineOffset: 4 }
        let inner: React.ReactNode = null
        if (el.type === 'text') Object.assign(base, { width: el.w || 312, fontSize: el.fontSize, color: el.color, fontFamily: fam(el, theme), fontWeight: el.weight || 400, textAlign: el.align || 'left', opacity: el.opacity ?? 1, lineHeight: 1.18, whiteSpace: 'pre-wrap' }), (inner = el.text)
        if (el.type === 'emoji') Object.assign(base, { fontSize: el.fontSize || 44, lineHeight: 1 }), (inner = el.text)
        if (el.type === 'sticker') Object.assign(base, { fontSize: el.fontSize || 14, background: el.bg || '#D4AF37', color: el.color || '#000', padding: '6px 12px', borderRadius: 999, fontWeight: 700, transform: 'rotate(-4deg)' }), (inner = el.text)
        if (el.type === 'overlay') Object.assign(base, { width: el.w || 360, height: el.h || 200, background: el.bg || '#000', opacity: el.opacity ?? 0.4, borderRadius: 20 })
        return <div key={el.id} style={base} onPointerDown={onDown ? (e) => onDown(e, el) : undefined}>{inner}</div>
      })}
    </div>
  )
}
