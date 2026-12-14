import { TOOLS } from '@/lib/ai'
import { Card } from '@/components/ui/card'
const core = ['AI story text, captions, hashtags & emojis', 'AI backgrounds in 7 styles', 'AI Theme Engine (colors + typography)', 'Drag-and-drop editor with stickers & overlays', '7 ready-made templates', '24-hour stories with viewers & reactions', 'Personal branding modes', 'Voice-to-story (speech to text)', 'Analytics with best time to post', 'Dark mode & fully responsive']
export default function Features() {
  return (
    <main className="mx-auto max-w-5xl px-6 pb-24 pt-36">
      <h1 className="font-display text-5xl font-bold md:text-7xl">Built for <span className="gold-text">creators.</span></h1>
      <div className="mt-12 grid gap-3 md:grid-cols-2">{core.map((c) => <Card key={c} className="py-4 text-sm">✦ {c}</Card>)}</div>
      <h2 className="mt-20 font-display text-3xl font-bold">AI toolkit</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">{Object.values(TOOLS).map((t) => <Card key={t.label}><h3 className="font-semibold">{t.label}</h3><p className="mt-1 text-sm text-muted">{t.desc}</p></Card>)}</div>
    </main>
  )
}
