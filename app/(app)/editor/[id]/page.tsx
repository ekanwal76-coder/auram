'use client'
import { use, useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Type, Smile, Sticker, Square, Trash2, Plus, Copy, Check } from 'lucide-react'
import { SlideView, W } from '@/components/story/slide-view'
import { Button } from '@/components/ui/button'
import { Card, Input } from '@/components/ui/card'
import type { El, Slide } from '@/lib/slides'
import { STYLE_GRADIENTS } from '@/lib/theme'
import { uid, cn } from '@/lib/utils'

const EMOJIS = ['✨', '🔥', '🚀', '💡', '❤️', '🎯', '📚', '💻', '🌍', '💪', '🎉', '⭐']
const GRADIENTS = [...Object.values(STYLE_GRADIENTS), 'linear-gradient(135deg,#667eea,#764ba2)', 'linear-gradient(135deg,#f093fb,#f5576c)', '#000000']
const STICKERS = ['NEW', 'LIVE', 'SALE', 'TIP', 'Swipe ➜', '★ 5.0']

export default function Editor({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [story, setStory] = useState<any>(null)
  const [cur, setCur] = useState(0); const [sel, setSel] = useState<string | null>(null)
  const [saved, setSaved] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [link, setLink] = useState(''); const [copied, setCopied] = useState(false)
  const drag = useRef<{ id: string; sx: number; sy: number; ox: number; oy: number } | null>(null)
  const timer = useRef<any>(null)

  useEffect(() => { fetch(`/api/stories/${id}`).then((r) => r.json()).then((d) => { setStory(d.story); if (d.story?.status === 'live') setLink(`${location.origin}/s/${d.story.slug}`) }) }, [id])

  const patch = useCallback((next: any) => {
    setStory(next); setSaved('saving'); clearTimeout(timer.current)
    timer.current = setTimeout(async () => {
      await fetch(`/api/stories/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slides: next.slides, title: next.title, theme: next.theme }) })
      setSaved('saved')
    }, 800)
  }, [id])

  if (!story) return <p className="text-muted">Loading editor…</p>
  const slide: Slide = story.slides[cur]
  const selEl = slide?.elements.find((e) => e.id === sel)
  const setSlide = (s: Slide) => patch({ ...story, slides: story.slides.map((x: Slide, i: number) => (i === cur ? s : x)) })
  const setEl = (elId: string, p: Partial<El>) => setSlide({ ...slide, elements: slide.elements.map((e) => (e.id === elId ? { ...e, ...p } : e)) })
  const add = (e: Omit<El, 'id'>) => { const el = { ...e, id: uid() } as El; setSlide({ ...slide, elements: [...slide.elements, el] }); setSel(el.id) }

  function onDown(e: React.PointerEvent, el: El) {
    e.preventDefault(); (e.target as HTMLElement).setPointerCapture(e.pointerId); setSel(el.id)
    drag.current = { id: el.id, sx: e.clientX, sy: e.clientY, ox: el.x, oy: el.y }
  }
  function onMove(e: React.PointerEvent) {
    const d = drag.current; if (!d) return
    setEl(d.id, { x: Math.round(d.ox + e.clientX - d.sx), y: Math.round(d.oy + e.clientY - d.sy) })
  }
  async function publish() {
    await fetch(`/api/stories/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slides: story.slides, title: story.title, theme: story.theme }) })
    const r = await fetch(`/api/stories/${id}/publish`, { method: 'POST' }); const d = await r.json()
    if (r.ok) { setStory({ ...story, ...d.story }); setLink(`${location.origin}/s/${d.story.slug}`) }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3"><Link href="/dashboard" className="text-sm text-muted">← Back</Link><Input className="h-9 w-64" value={story.title} onChange={(e) => patch({ ...story, title: e.target.value })} /><span className="text-xs text-muted">{saved === 'saving' ? 'Saving…' : saved === 'saved' ? 'Saved' : ''}</span></div>
        <Button onClick={publish}>{story.status === 'live' ? 'Republish (24h)' : 'Publish for 24h'}</Button>
      </div>
      {link && <Card className="mt-4 flex items-center justify-between gap-3 py-3"><code className="truncate text-sm">{link}</code><button onClick={() => { navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 1500) }} aria-label="Copy link">{copied ? <Check className="h-4 w-4 text-gold-500" /> : <Copy className="h-4 w-4" />}</button></Card>}
      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_auto_260px]">
        <Card className="space-y-4 p-4">
          <div className="grid grid-cols-4 gap-2">
            <Button variant="outline" size="sm" aria-label="Add text" onClick={() => add({ type: 'text', text: 'Your text', x: 24, y: 260, w: 312, fontSize: 28, color: story.theme?.textColor || '#fff', font: 'heading', weight: 700 })}><Type className="h-4 w-4" /></Button>
            <Button variant="outline" size="sm" aria-label="Add emoji" onClick={() => add({ type: 'emoji', text: '✨', x: 150, y: 300, fontSize: 56 })}><Smile className="h-4 w-4" /></Button>
            <Button variant="outline" size="sm" aria-label="Add sticker" onClick={() => add({ type: 'sticker', text: 'NEW', x: 140, y: 100, fontSize: 14, bg: '#D4AF37', color: '#000' })}><Sticker className="h-4 w-4" /></Button>
            <Button variant="outline" size="sm" aria-label="Add overlay" onClick={() => add({ type: 'overlay', x: 0, y: 380, w: 360, h: 260, bg: '#000', opacity: 0.45 })}><Square className="h-4 w-4" /></Button>
          </div>
          <div><p className="mb-2 text-xs text-muted">Emojis</p><div className="flex flex-wrap gap-1">{EMOJIS.map((e) => <button key={e} className="h-8 w-8 rounded-lg text-lg hover:bg-white/10" onClick={() => add({ type: 'emoji', text: e, x: 150, y: 300, fontSize: 48 })}>{e}</button>)}</div></div>
          <div><p className="mb-2 text-xs text-muted">Stickers</p><div className="flex flex-wrap gap-1">{STICKERS.map((s) => <button key={s} className="rounded-full border border-line px-2 py-1 text-xs hover:border-gold-500" onClick={() => add({ type: 'sticker', text: s, x: 140, y: 100, fontSize: 14, bg: '#D4AF37', color: '#000' })}>{s}</button>)}</div></div>
          <div><p className="mb-2 text-xs text-muted">Background</p><div className="flex flex-wrap gap-2">{GRADIENTS.map((g) => <button key={g} aria-label="Set background" className="h-8 w-8 rounded-full border border-line" style={{ background: g }} onClick={() => setSlide({ ...slide, background: { type: 'gradient', value: g } })} />)}</div></div>
        </Card>

        <div className="flex flex-col items-center gap-4">
          <div onPointerMove={onMove} onPointerUp={() => (drag.current = null)} onPointerDown={(e) => e.target === e.currentTarget && setSel(null)} style={{ width: W, touchAction: 'none' }} className="shadow-2xl rounded-[28px]">
            <SlideView slide={slide} theme={story.theme} selectedId={sel} onDown={onDown} />
          </div>
          <div className="flex items-center gap-2">
            {story.slides.map((_: Slide, i: number) => <button key={i} onClick={() => { setCur(i); setSel(null) }} className={cn('h-9 w-9 rounded-lg border text-sm', i === cur ? 'border-gold-500 text-gold-500' : 'border-line text-muted')}>{i + 1}</button>)}
            <button aria-label="Add slide" onClick={() => { patch({ ...story, slides: [...story.slides, { id: uid(), durationMs: 5000, background: slide.background, elements: [] }] }); setCur(story.slides.length) }} className="grid h-9 w-9 place-items-center rounded-lg border border-dashed border-line"><Plus className="h-4 w-4" /></button>
          </div>
        </div>

        <Card className="space-y-4 p-4">
          {selEl ? (
            <>
              <div className="flex items-center justify-between"><p className="text-sm font-semibold capitalize">{selEl.type}</p><button aria-label="Delete element" onClick={() => { setSlide({ ...slide, elements: slide.elements.filter((e) => e.id !== selEl.id) }); setSel(null) }}><Trash2 className="h-4 w-4 text-red-400" /></button></div>
              {selEl.type !== 'overlay' && <Input value={selEl.text || ''} onChange={(e) => setEl(selEl.id, { text: e.target.value })} />}
              {selEl.type !== 'overlay' && <label className="block text-xs text-muted">Size · {selEl.fontSize}<input type="range" min={10} max={96} value={selEl.fontSize || 20} onChange={(e) => setEl(selEl.id, { fontSize: +e.target.value })} className="w-full accent-[#D4AF37]" /></label>}
              {selEl.type === 'text' && <><div className="flex items-center gap-2 text-xs text-muted">Color <input type="color" value={selEl.color || '#ffffff'} onChange={(e) => setEl(selEl.id, { color: e.target.value })} /></div>
                <div className="flex gap-2"><Button size="sm" variant={selEl.font === 'heading' ? 'gold' : 'outline'} onClick={() => setEl(selEl.id, { font: 'heading' })}>Heading</Button><Button size="sm" variant={selEl.font === 'body' ? 'gold' : 'outline'} onClick={() => setEl(selEl.id, { font: 'body' })}>Body</Button></div>
                <div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => setEl(selEl.id, { align: 'left' })}>Left</Button><Button size="sm" variant="outline" onClick={() => setEl(selEl.id, { align: 'center' })}>Center</Button></div></>}
              {selEl.type === 'overlay' && <><label className="block text-xs text-muted">Opacity<input type="range" min={0.1} max={1} step={0.05} value={selEl.opacity ?? 0.4} onChange={(e) => setEl(selEl.id, { opacity: +e.target.value })} className="w-full accent-[#D4AF37]" /></label><label className="block text-xs text-muted">Height<input type="range" min={40} max={640} value={selEl.h || 200} onChange={(e) => setEl(selEl.id, { h: +e.target.value })} className="w-full accent-[#D4AF37]" /></label></>}
            </>
          ) : <p className="text-sm text-muted">Select an element on the canvas to edit it. Drag to move.</p>}
          {story.caption && <div className="border-t border-line pt-3"><p className="text-xs text-muted">Caption</p><p className="mt-1 text-sm">{story.caption}</p><p className="mt-2 text-xs text-gold-500">{story.hashtags?.map((h: string) => `#${h}`).join(' ')}</p></div>}
        </Card>
      </div>
    </div>
  )
}
