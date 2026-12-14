'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Logo from '@/components/logo'
import { Button } from '@/components/ui/button'
import { Card, Input } from '@/components/ui/card'
const PERSONAS = ['developer', 'designer', 'student', 'teacher', 'entrepreneur']
export default function Register() {
  const r = useRouter()
  const [f, setF] = useState({ name: '', email: '', password: '', persona: 'developer' }); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr('')
    const res = await fetch('/api/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })
    if (!res.ok) { setErr((await res.json()).error || 'Could not register'); setBusy(false); return }
    await signIn('credentials', { email: f.email, password: f.password, redirect: false })
    r.push('/dashboard')
  }
  return (
    <main className="mesh grid min-h-screen place-items-center px-6">
      <Card className="w-full max-w-sm"><div className="mb-6 flex justify-center"><Logo /></div>
        <form onSubmit={submit} className="space-y-3">
          <Input placeholder="Full name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required />
          <Input type="email" placeholder="Email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required />
          <Input type="password" placeholder="Password (min 8 chars)" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required minLength={8} />
          <select value={f.persona} onChange={(e) => setF({ ...f, persona: e.target.value })} className="h-11 w-full rounded-xl border border-line bg-transparent px-4 text-sm capitalize">{PERSONAS.map((p) => <option key={p} value={p} className="text-black">{p} mode</option>)}</select>
          {err && <p className="text-sm text-red-400">{err}</p>}
          <Button className="w-full" disabled={busy}>{busy ? 'Creating…' : 'Create account'}</Button>
        </form>
        <p className="mt-5 text-center text-sm text-muted">Have an account? <Link href="/login" className="text-gold-500">Log in</Link></p>
      </Card>
    </main>
  )
}
