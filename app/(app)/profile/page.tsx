'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Card, Badge } from '@/components/ui/card'
export default function Profile() {
  const [u, setU] = useState<any>(null); const [stories, setStories] = useState<any[]>([])
  useEffect(() => { fetch('/api/me').then((r) => r.json()).then((d) => setU(d.user)); fetch('/api/stories').then((r) => r.json()).then((d) => setStories(d.stories || [])) }, [])
  if (!u) return <p className="text-muted">Loading…</p>
  const live = stories.filter((s) => s.status === 'live')
  return (
    <div>
      <Card className="flex items-center gap-5"><div className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-b from-gold-300 to-gold-700 font-display text-3xl text-black">{(u.name || u.email)[0].toUpperCase()}</div>
        <div><h1 className="font-display text-3xl font-bold">{u.name}</h1><p className="text-sm text-muted">{u.email}{u.brandKit?.handle ? ` · @${u.brandKit.handle}` : ''}</p><div className="mt-2 flex gap-2"><Badge className="capitalize">{u.persona} mode</Badge><Badge className="capitalize">{u.plan}</Badge><Badge>{u.credits} credits</Badge></div></div></Card>
      <h2 className="mt-10 text-lg font-semibold">Live stories</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{live.length === 0 && <p className="text-sm text-muted">Nothing live right now.</p>}{live.map((s) => <Link key={s._id} href={`/s/${s.slug}`} target="_blank"><div className="h-48 rounded-2xl p-3 text-sm font-semibold" style={{ background: s.slides?.[0]?.background?.value }}>{s.title}</div></Link>)}</div>
    </div>
  )
}
