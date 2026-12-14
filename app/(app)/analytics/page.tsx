'use client'
import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
const fmtHour = (h: number) => `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`
export default function Analytics() {
  const [d, setD] = useState<any>(null)
  useEffect(() => { fetch('/api/analytics').then((r) => r.json()).then(setD) }, [])
  if (!d?.totals) return <p className="text-muted">Loading…</p>
  const max = Math.max(1, ...d.byHour)
  const local = d.bestHourUTC === null ? null : (d.bestHourUTC - new Date().getTimezoneOffset() / 60 + 24) % 24
  const kpis = [['Views', d.totals.views], ['Reactions', d.totals.reactions], ['Engagement', `${d.totals.engagement}%`], ['Live stories', d.totals.live]]
  return (
    <div>
      <h1 className="font-display text-4xl font-bold">Analytics</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{kpis.map(([k, v]) => <Card key={k as string}><p className="text-sm text-muted">{k}</p><p className="mt-2 font-display text-4xl font-bold gold-text">{v}</p></Card>)}</div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card><h2 className="font-semibold">Views by hour (UTC)</h2><div className="mt-6 flex h-40 items-end gap-1">{d.byHour.map((n: number, h: number) => <div key={h} title={`${h}:00 — ${n}`} className="flex-1 rounded-t bg-gradient-to-t from-gold-700 to-gold-300" style={{ height: `${Math.max(3, (n / max) * 100)}%`, opacity: n ? 1 : 0.2 }} />)}</div>
          <p className="mt-4 text-sm text-muted">{local === null ? 'Publish stories to get a posting-time recommendation.' : <>Recommended posting time: <b className="text-gold-500">{fmtHour(Math.round(local))}</b> (your local time)</>}</p></Card>
        <Card><h2 className="font-semibold">Best performing stories</h2><div className="mt-4 space-y-3">{d.top.length === 0 && <p className="text-sm text-muted">No stories yet.</p>}{d.top.map((s: any, i: number) => <div key={s._id} className="flex items-center justify-between text-sm"><span className="truncate"><span className="mr-2 text-gold-500">{i + 1}</span>{s.title}</span><span className="text-muted">{s.stats?.views || 0} views · {s.stats?.reactions || 0} ♥</span></div>)}</div></Card>
      </div>
    </div>
  )
}
