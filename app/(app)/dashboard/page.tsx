'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Plus, Trash2 } from 'lucide-react'
import { Card, Badge } from '@/components/ui/card'
import { buttonClass } from '@/components/ui/button'

function Countdown({ to }: { to: string }) {
  const [t, setT] = useState('')
  useEffect(() => {
    const tick = () => { const ms = new Date(to).getTime() - Date.now(); if (ms <= 0) return setT('expired'); setT(`${Math.floor(ms / 3.6e6)}h ${Math.floor((ms % 3.6e6) / 6e4)}m left`) }
    tick(); const i = setInterval(tick, 30000); return () => clearInterval(i)
  }, [to])
  return <span>{t}</span>
}
export default function Dashboard() {
  const [stories, setStories] = useState<any[] | null>(null)
  const [me, setMe] = useState<any>(null)
  const load = () => fetch('/api/stories').then((r) => r.json()).then((d) => setStories(d.stories || []))
  useEffect(() => { load(); fetch('/api/me').then((r) => r.json()).then((d) => setMe(d.user)) }, [])
  async function del(id: string) { if (!confirm('Delete this story?')) return; await fetch(`/api/stories/${id}`, { method: 'DELETE' }); load() }
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="font-display text-4xl font-bold">Welcome{me?.name ? `, ${me.name.split(' ')[0]}` : ''} <span className="gold-text">✦</span></h1><p className="mt-1 text-muted">{me ? `${me.credits} credits left · ${me.plan} plan` : ' '}</p></div>
        <Link href="/generate" className={buttonClass()}><Plus className="h-4 w-4" />New story</Link>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stories === null && <p className="text-muted">Loading…</p>}
        {stories?.length === 0 && <Card className="sm:col-span-3 py-14 text-center"><p className="font-display text-2xl">No stories yet</p><p className="mt-1 text-muted">Generate your first one in seconds.</p><Link href="/generate" className={buttonClass({}, 'mt-6')}>Create story</Link></Card>}
        {stories?.map((s) => (
          <Card key={s._id} className="flex flex-col gap-3 p-5">
            <div className="h-36 rounded-2xl" style={{ background: s.slides?.[0]?.background?.value || '#222' }} />
            <div className="flex items-start justify-between gap-2"><h3 className="font-semibold leading-tight">{s.title}</h3><Badge className={s.status === 'live' ? 'border-gold-500 text-gold-500' : ''}>{s.status}</Badge></div>
            <p className="text-xs text-muted">{s.status === 'live' ? <><Countdown to={s.expiresAt} /> · {s.stats?.views || 0} views · {s.stats?.reactions || 0} reactions</> : `${s.slides?.length || 0} slides`}</p>
            <div className="mt-auto flex gap-2">
              <Link href={`/editor/${s._id}`} className={buttonClass({ variant: 'outline', size: 'sm' })}>Edit</Link>
              {s.status === 'live' && <Link href={`/s/${s.slug}`} target="_blank" className={buttonClass({ variant: 'glass', size: 'sm' })}>View</Link>}
              <button onClick={() => del(s._id)} aria-label="Delete" className="ml-auto grid h-8 w-8 place-items-center rounded-full hover:bg-red-500/10"><Trash2 className="h-4 w-4 text-red-400" /></button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
