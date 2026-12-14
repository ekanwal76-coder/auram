'use client'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, Input } from '@/components/ui/card'
import ThemeToggle from '@/components/theme-toggle'
const PERSONAS = ['developer', 'designer', 'student', 'teacher', 'entrepreneur']
export default function Settings() {
  const [f, setF] = useState({ name: '', persona: 'developer', handle: '', c1: '', c2: '', c3: '' }); const [msg, setMsg] = useState('')
  useEffect(() => { fetch('/api/me').then((r) => r.json()).then(({ user: u }) => setF({ name: u.name || '', persona: u.persona, handle: u.brandKit?.handle || '', c1: u.brandKit?.colors?.[0] || '', c2: u.brandKit?.colors?.[1] || '', c3: u.brandKit?.colors?.[2] || '' })) }, [])
  async function save() {
    const colors = [f.c1, f.c2, f.c3].filter(Boolean)
    const r = await fetch('/api/me', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: f.name, persona: f.persona, handle: f.handle, brandColors: colors.length === 3 ? colors : undefined }) })
    setMsg(r.ok ? 'Saved ✓' : 'Could not save')
  }
  return (
    <div className="max-w-xl">
      <h1 className="font-display text-4xl font-bold">Settings</h1>
      <Card className="mt-8 space-y-4">
        <label className="block text-sm">Name<Input className="mt-1" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
        <label className="block text-sm">Branding mode<select value={f.persona} onChange={(e) => setF({ ...f, persona: e.target.value })} className="mt-1 h-11 w-full rounded-xl border border-line bg-transparent px-4 text-sm capitalize">{PERSONAS.map((p) => <option key={p} value={p} className="text-black">{p}</option>)}</select></label>
        <label className="block text-sm">Handle<Input className="mt-1" value={f.handle} onChange={(e) => setF({ ...f, handle: e.target.value })} placeholder="yourname" /></label>
        <div><p className="text-sm">Brand colors (set all 3 hex values to use, e.g. #111111)</p><div className="mt-1 grid grid-cols-3 gap-2"><Input value={f.c1} onChange={(e) => setF({ ...f, c1: e.target.value })} placeholder="#111111" /><Input value={f.c2} onChange={(e) => setF({ ...f, c2: e.target.value })} placeholder="#2A2208" /><Input value={f.c3} onChange={(e) => setF({ ...f, c3: e.target.value })} placeholder="#D4AF37" /></div></div>
        <div className="flex items-center justify-between"><span className="text-sm">Appearance</span><ThemeToggle /></div>
        <div className="flex items-center gap-3"><Button onClick={save}>Save changes</Button><span className="text-sm text-muted">{msg}</span></div>
      </Card>
    </div>
  )
}
