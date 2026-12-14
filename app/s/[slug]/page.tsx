'use client'
import { use, useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { SlideView, W, H } from '@/components/story/slide-view'
const REACT = ['❤️', '🔥', '👏', '😮', '😂']
export default function Viewer({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const [story, setStory] = useState<any>(null); const [state, setState] = useState<'loading' | 'ok' | 'expired' | 'missing'>('loading')
  const [i, setI] = useState(0); const [p, setP] = useState(0); const [paused, setPaused] = useState(false); const [scale, setScale] = useState(1); const [burst, setBurst] = useState('')
  const sent = useRef(false)
  const ev = useCallback((type: string, emoji?: string) => fetch(`/api/public/${slug}/event`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type, emoji }), keepalive: true }), [slug])

  useEffect(() => {
    fetch(`/api/public/${slug}`).then(async (r) => { if (r.status === 410) return setState('expired'); if (!r.ok) return setState('missing'); setStory((await r.json()).story); setState('ok') })
    const fit = () => setScale(Math.min(1, (window.innerHeight - 24) / H, (window.innerWidth - 16) / W)); fit(); window.addEventListener('resize', fit); return () => window.removeEventListener('resize', fit)
  }, [slug])
  useEffect(() => { if (state === 'ok' && !sent.current) { sent.current = true; ev('view') } }, [state, ev])
  useEffect(() => {
    if (state !== 'ok' || paused) return
    const dur = story.slides[i].durationMs || 5000; const t0 = Date.now() - p * dur
    const id = setInterval(() => {
      const pr = (Date.now() - t0) / dur
      if (pr >= 1) { if (i < story.slides.length - 1) { setI(i + 1); setP(0) } else { ev('complete'); clearInterval(id); setP(1) } } else setP(pr)
    }, 50)
    return () => clearInterval(id)
  }, [state, i, paused, story]) // eslint-disable-line

  if (state === 'loading') return <main className="grid min-h-screen place-items-center text-muted">Loading…</main>
  if (state !== 'ok') return <main className="mesh grid min-h-screen place-items-center px-6 text-center"><div><p className="font-display text-4xl font-bold">{state === 'expired' ? 'This story has ended' : 'Story not found'}</p><p className="mt-2 text-muted">{state === 'expired' ? 'Stories on Aurum last 24 hours.' : 'The link may be wrong.'}</p><Link href="/" className="mt-6 inline-block text-gold-500">Create your own →</Link></div></main>
  const go = (d: number) => { const n = i + d; if (n >= 0 && n < story.slides.length) { setI(n); setP(0) } }
  return (
    <main className="grid min-h-screen place-items-center bg-black">
      <div style={{ width: W * scale, height: H * scale, position: 'relative' }}>
        <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: W, height: H, position: 'absolute' }}>
          <SlideView slide={story.slides[i]} theme={story.theme} />
          <div className="absolute inset-x-3 top-3 flex gap-1">{story.slides.map((_: any, k: number) => <div key={k} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30"><div className="h-full bg-white" style={{ width: `${k < i ? 100 : k === i ? p * 100 : 0}%` }} /></div>)}</div>
          <div className="absolute inset-0 flex" onPointerDown={() => setPaused(true)} onPointerUp={() => setPaused(false)}><button aria-label="Previous" className="w-1/3" onClick={() => go(-1)} /><div className="w-1/3" /><button aria-label="Next" className="w-1/3" onClick={() => go(1)} /></div>
          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-3">{REACT.map((e) => <button key={e} className="text-2xl transition active:scale-125" onClick={() => { ev('react', e); setBurst(e); setTimeout(() => setBurst(''), 700) }}>{e}</button>)}</div>
          {burst && <div className="pointer-events-none absolute inset-0 grid place-items-center text-8xl animate-float">{burst}</div>}
        </div>
      </div>
    </main>
  )
}
