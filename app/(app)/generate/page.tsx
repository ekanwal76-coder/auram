'use client'
import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Mic, Sparkles, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, Textarea } from '@/components/ui/card'
import { SlideView } from '@/components/story/slide-view'
import { STYLES, STYLE_GRADIENTS } from '@/lib/theme'
import { cn } from '@/lib/utils'

const TEMPLATES = [
  { n: 'Motivational', p: 'A motivational story about never giving up' }, { n: 'Educational', p: 'Explain a concept simply in 4 slides: ' }, { n: 'Coding', p: 'A developer tip story about: ' },
  { n: 'Personal Branding', p: 'Introduce myself and what I do: ' }, { n: 'School Announcement', p: 'School announcement: ' }, { n: 'Startup Launch', p: 'Launching my startup: ' }, { n: 'Product Promotion', p: 'Promote my product: ' },
]
const TONES = ['inspiring', 'professional', 'funny', 'minimal', 'bold']
export default function Generate() {
  const r = useRouter()
  const [prompt, setPrompt] = useState(''); const [style, setStyle] = useState('luxury'); const [tone, setTone] = useState('inspiring')
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const [out, setOut] = useState<any>(null); const [listening, setListening] = useState(false)
  const rec = useRef<any>(null)

  function voice() {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SR) return setErr('Voice input is not supported in this browser (try Chrome).')
    if (listening) { rec.current?.stop(); return }
    const x = new SR(); x.continuous = true; x.interimResults = true; x.lang = 'en-US'
    const base = prompt
    x.onresult = (e: any) => setPrompt((base + ' ' + Array.from(e.results).map((r: any) => r[0].transcript).join(' ')).trim())
    x.onend = () => setListening(false)
    rec.current = x; x.start(); setListening(true)
  }
  async function generate() {
    setBusy(true); setErr(''); setOut(null)
    const res = await fetch('/api/ai/story', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ input: prompt, tone, background: STYLE_GRADIENTS[style] }) })
    const d = await res.json(); setBusy(false)
    if (!res.ok) return setErr(d.error || 'Failed'); setOut(d)
  }
  async function aiBackground() {
    if (!out) return; setBusy(true)
    const res = await fetch('/api/ai/image', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: out.result.slides[0].visualPrompt || prompt, style }) })
    const d = await res.json(); setBusy(false)
    if (!res.ok) return setErr(d.error || 'Failed')
    setOut({ ...out, built: { ...out.built, slides: out.built.slides.map((s: any) => ({ ...s, background: d.background })) } })
  }
  async function save() {
    const b = out.built
    const res = await fetch('/api/stories', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: out.result.slides[0].headline, prompt, style, slides: b.slides, theme: b.theme, caption: out.result.caption, hashtags: out.result.hashtags, emojis: out.result.emojis }) })
    const d = await res.json(); r.push(`/editor/${d.story._id}`)
  }
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
      <div>
        <h1 className="font-display text-4xl font-bold">Story <span className="gold-text">Generator</span></h1>
        <Card className="mt-6 space-y-5">
          <div className="relative"><Textarea rows={4} placeholder="Describe your story idea…" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
            <button onClick={voice} aria-label="Voice input" className={cn('absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full glass', listening && 'animate-pulse text-red-400')}><Mic className="h-4 w-4" /></button></div>
          <div className="flex flex-wrap gap-2">{TEMPLATES.map((t) => <button key={t.n} onClick={() => setPrompt(t.p)} className="rounded-full border border-line px-3 py-1 text-xs text-muted hover:border-gold-500 hover:text-[var(--fg)]">{t.n}</button>)}</div>
          <div><p className="mb-2 text-xs uppercase tracking-wider text-muted">Visual style</p><div className="flex flex-wrap gap-2">{STYLES.map((s) => <button key={s} onClick={() => setStyle(s)} className={cn('rounded-full border px-4 py-1.5 text-sm capitalize', style === s ? 'border-gold-500 text-gold-500' : 'border-line text-muted')}>{s}</button>)}</div></div>
          <div><p className="mb-2 text-xs uppercase tracking-wider text-muted">Tone</p><div className="flex flex-wrap gap-2">{TONES.map((s) => <button key={s} onClick={() => setTone(s)} className={cn('rounded-full border px-4 py-1.5 text-sm capitalize', tone === s ? 'border-gold-500 text-gold-500' : 'border-line text-muted')}>{s}</button>)}</div></div>
          {err && <p className="text-sm text-red-400">{err}</p>}
          <Button size="lg" onClick={generate} disabled={busy || prompt.trim().length < 2}>{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}Generate story · 1 credit</Button>
        </Card>
        {out && (
          <Card className="mt-6 space-y-4">
            <div><p className="text-xs uppercase tracking-wider text-muted">Caption</p><p className="mt-1">{out.result.caption}</p></div>
            <div className="flex flex-wrap gap-2">{out.result.hashtags?.map((h: string) => <span key={h} className="text-sm text-gold-500">#{h}</span>)}</div>
            <p className="text-2xl">{out.result.emojis?.join(' ')}</p>
            <p className="text-xs text-muted">Generated by: {out.provider}{out.provider === 'demo' ? ' (add an API key in .env.local for real AI)' : ''} · mood: {out.result.mood}</p>
            <div className="flex gap-2"><Button onClick={save}>Open in editor</Button><Button variant="outline" onClick={aiBackground} disabled={busy}>AI background · 3 credits</Button></div>
          </Card>
        )}
      </div>
      <div className="flex justify-center lg:sticky lg:top-8 lg:self-start">
        {out ? <div className="flex gap-3 overflow-x-auto pb-2" style={{ maxWidth: 400 }}>{out.built.slides.slice(0, 1).map((s: any) => <div key={s.id} style={{ transform: 'scale(.9)', transformOrigin: 'top center' }}><SlideView slide={s} theme={out.built.theme} /></div>)}</div>
          : <div className="grid h-[576px] w-[324px] place-items-center rounded-[28px] border border-dashed border-line text-sm text-muted">Preview appears here</div>}
      </div>
    </div>
  )
}
