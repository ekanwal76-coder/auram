'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Logo from '@/components/logo'
import { Button } from '@/components/ui/button'
import { Card, Input } from '@/components/ui/card'
export default function Login() {
  const r = useRouter()
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr('')
    const res = await signIn('credentials', { email, password, redirect: false })
    setBusy(false)
    if (res?.error) setErr('Wrong email or password.'); else r.push('/dashboard')
  }
  return (
    <main className="mesh grid min-h-screen place-items-center px-6">
      <Card className="w-full max-w-sm"><div className="mb-6 flex justify-center"><Logo /></div>
        <form onSubmit={submit} className="space-y-3">
          <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {err && <p className="text-sm text-red-400">{err}</p>}
          <Button className="w-full" disabled={busy}>{busy ? 'Signing in…' : 'Log in'}</Button>
        </form>
        <Button variant="outline" className="mt-3 w-full" onClick={() => signIn('google', { callbackUrl: '/dashboard' })}>Continue with Google</Button>
        <p className="mt-5 text-center text-sm text-muted">New here? <Link href="/register" className="text-gold-500">Create account</Link></p>
      </Card>
    </main>
  )
}
