'use client'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Sparkles, Wand2, Clock, BarChart3, Mic, Palette } from 'lucide-react'
import { buttonClass } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const features = [
  { i: Sparkles, t: 'AI Story Generator', d: 'One prompt becomes slides, captions, hashtags and emojis.' },
  { i: Palette, t: 'AI Theme Engine', d: 'Colors and typography matched to your story’s mood.' },
  { i: Wand2, t: 'Drag-and-drop Editor', d: 'Text, stickers, emojis, overlays and gradients.' },
  { i: Clock, t: '24-hour Stories', d: 'Publish a link that expires automatically after a day.' },
  { i: BarChart3, t: 'Analytics', d: 'Views, engagement and your best time to post.' },
  { i: Mic, t: 'Voice Stories', d: 'Speak your idea — we turn it into a story.' },
]
export default function Landing() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 600], [0, -80])
  const y2 = useTransform(scrollY, [0, 600], [0, -160])
  const rot = useTransform(scrollY, [0, 600], [0, 6])
  return (
    <main>
      <section className="mesh relative overflow-hidden px-6 pb-24 pt-40 text-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="mx-auto max-w-4xl">
          <span className="glass rounded-full px-4 py-1.5 text-xs text-muted">✦ AI-powered 24-hour stories</span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight md:text-8xl">Stories that <span className="gold-text">stop the scroll.</span></h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">Describe an idea. Aurum writes it, designs it and publishes it — beautifully, in seconds.</p>
          <div className="mt-9 flex justify-center gap-3">
            <Link href="/register" className={buttonClass({ size: 'lg' })}>Create your first story</Link>
            <Link href="/features" className={buttonClass({ variant: 'glass', size: 'lg' })}>See features</Link>
          </div>
        </motion.div>
        <div className="relative mx-auto mt-20 flex h-[460px] max-w-3xl items-start justify-center">
          {[{ y: y1, bg: 'linear-gradient(160deg,#0A0A0A,#2A2208 60%,#D4AF37 140%)', t: 'Discipline beats motivation.', x: -150, r: -8 }, { y: y2, bg: 'linear-gradient(160deg,#05070A,#0B1F17 60%,#34D399 150%)', t: 'Ship it. Then improve it.', x: 0, r: 0 }, { y: y1, bg: 'linear-gradient(160deg,#4C1D95,#BE185D 60%,#F59E0B)', t: 'Launch day is here 🚀', x: 150, r: 8 }].map((c, i) => (
            <motion.div key={i} style={{ y: c.y, x: c.x, rotate: i === 1 ? 0 : rot, background: c.bg }} className="absolute h-[420px] w-[220px] rounded-[2rem] border border-white/10 p-6 text-left shadow-2xl">
              <div className="mb-8 flex gap-1">{[0, 1, 2].map((k) => <div key={k} className={`h-1 flex-1 rounded-full ${k === 0 ? 'bg-white' : 'bg-white/30'}`} />)}</div>
              <p className="mt-24 font-display text-2xl font-bold leading-tight text-white">{c.t}</p>
            </motion.div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-center font-display text-4xl font-bold md:text-6xl">Everything you need. <span className="gold-text">Nothing you don’t.</span></h2>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {features.map((f, i) => (
            <motion.div key={f.t} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
              <Card className="h-full transition hover:-translate-y-1 hover:shadow-gold"><f.i className="h-6 w-6 text-gold-500" /><h3 className="mt-4 text-lg font-semibold">{f.t}</h3><p className="mt-2 text-sm text-muted">{f.d}</p></Card>
            </motion.div>
          ))}
        </div>
      </section>
      <section className="px-6 pb-28 text-center">
        <Card className="mx-auto max-w-3xl py-14"><h2 className="font-display text-4xl font-bold">Ready to tell your story?</h2><p className="mt-3 text-muted">50 free credits. No card required.</p><Link href="/register" className={buttonClass({ size: 'lg' }, 'mt-8')}>Get started free</Link></Card>
      </section>
    </main>
  )
}
