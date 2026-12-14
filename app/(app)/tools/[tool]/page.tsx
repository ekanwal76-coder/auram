'use client'
import { use, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Loader2 } from 'lucide-react'
import { TOOLS, type ToolId } from '@/lib/ai'
import { Button } from '@/components/ui/button'
import { Card, Textarea, Input } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export default function ToolPage({ params }: { params: Promise<{ tool: string }> }) {
  const { tool } = use(params)
  const def = TOOLS[tool as ToolId]
  const r = useRouter()
  const [input, setInput] = useState(''); const [tone, setTone] = useState('inspiring'); const [busy, setBusy] = useState(false); const [out, setOut] = useState<any>(null); const [err, setErr] = useState('')
  async function run() {
    setBusy(true); setErr(''); setOut(null)
    const res = await fetch(`/api/ai/${tool}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ input, tone }) })
    const d = await res.json(); setBusy(false); res.ok ? setOut(d) : setErr(d.error || 'Failed')
  }
  async function toStory() {
    const res = await fetch('/api/stories', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: out.result.slides[0].headline, prompt: input, slides: out.built.slides, theme: out.built.theme, caption: out.result.caption, hashtags: out.result.hashtags, emojis: out.result.emojis }) })
    r.push(`/editor/${(await res.json()).story._id}`)
  }
  if (!def) return <p>Unknown tool.</p>
  return (
    <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
      <nav className="flex gap-2 overflow-x-auto lg:flex-col">{Object.entries(TOOLS).filter(([k]) => k !== 'story').map(([k, t]) => <Link key={k} href={`/tools/${k}`} className={cn('whitespace-nowrap rounded-xl px-3 py-2 text-sm', k === tool ? 'bg-black/5 dark:bg-white/10' : 'text-muted hover:bg-black/5 dark:hover:bg-white/10')}>{t.label}</Link>)}</nav>
      <div>
        <h1 className="font-display text-4xl font-bold">{def.label}</h1><p className="mt-1 text-muted">{def.desc} · {def.cost} credit{def.cost > 1 ? 's' : ''}</p>
        <Card className="mt-6 space-y-4">
          <Textarea rows={6} placeholder={def.placeholder} value={input} onChange={(e) => setInput(e.target.value)} />
          {(def.kind === 'quote' || def.kind === 'story') && <Input placeholder="Tone (e.g. inspiring, funny, professional)" value={tone} onChange={(e) => setTone(e.target.value)} />}
          {err && <p className="text-sm text-red-400">{err}</p>}
          <Button onClick={run} disabled={busy || input.trim().length < 2}>{busy && <Loader2 className="h-4 w-4 animate-spin" />}Run</Button>
        </Card>
        {out && (
          <Card className="mt-6 space-y-3">
            {out.kind === 'quote' && out.result.quotes.map((q: string) => <p key={q} className="border-l-2 border-gold-500 pl-4 font-display text-xl">{q}</p>)}
            {out.kind === 'text' && <><p className="whitespace-pre-wrap">{out.result.text}</p>{out.result.changes?.map((c: string) => <p key={c} className="text-sm text-muted">• {c}</p>)}</>}
            {out.kind === 'battle' && <div className="grid gap-4 md:grid-cols-2">{(['a', 'b'] as const).map((k) => <div key={k} className={cn('rounded-2xl border p-4', out.result.winner === k.toUpperCase() ? 'border-gold-500' : 'border-line')}><p className="mb-2 text-xs text-muted">Version {k.toUpperCase()} {out.result.winner === k.toUpperCase() && '🏆'}</p><p className="whitespace-pre-wrap">{out.result[k]}</p></div>)}<p className="text-sm text-muted md:col-span-2">Why: {out.result.reason}</p></div>}
            {out.kind === 'story' && <><p className="font-semibold">{out.result.caption}</p>{out.result.slides.map((s: any, i: number) => <p key={i} className="text-sm"><b>{s.headline}</b> — {s.body}</p>)}<div className="flex flex-wrap gap-2">{out.result.hashtags?.map((h: string) => <span key={h} className="text-sm text-gold-500">#{h}</span>)}</div><Button onClick={toStory}>Open in editor</Button></>}
          </Card>
        )}
      </div>
    </div>
  )
}
