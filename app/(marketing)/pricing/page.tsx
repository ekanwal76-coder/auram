import Link from 'next/link'
import { Check } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { buttonClass } from '@/components/ui/button'
const plans = [
  { n: 'Free', p: '$0', c: '50 credits', f: ['All AI tools', 'Editor & templates', '24h stories', 'Basic analytics'] },
  { n: 'Pro', p: '$12', c: '500 credits / mo', f: ['Everything in Free', 'Brand kit', 'No watermark', 'Advanced analytics'], hot: true },
  { n: 'Studio', p: '$39', c: '2,500 credits / mo', f: ['Everything in Pro', 'Team seats', 'Priority AI', 'API access'] },
]
export default function Pricing() {
  return (
    <main className="mx-auto max-w-5xl px-6 pb-24 pt-36 text-center">
      <h1 className="font-display text-5xl font-bold md:text-7xl">Simple <span className="gold-text">pricing.</span></h1>
      <div className="mt-14 grid gap-5 text-left md:grid-cols-3">
        {plans.map((p) => (
          <Card key={p.n} className={p.hot ? 'shadow-gold ring-1 ring-gold-500' : ''}>
            <h3 className="font-semibold">{p.n}</h3><p className="mt-3 font-display text-5xl font-bold">{p.p}<span className="text-base font-normal text-muted">/mo</span></p><p className="mt-1 text-sm text-gold-500">{p.c}</p>
            <ul className="mt-6 space-y-2 text-sm">{p.f.map((x) => <li key={x} className="flex gap-2"><Check className="h-4 w-4 text-gold-500" />{x}</li>)}</ul>
            <Link href="/register" className={buttonClass({ variant: p.hot ? 'gold' : 'outline' }, 'mt-8 w-full')}>Choose {p.n}</Link>
          </Card>
        ))}
      </div>
      <p className="mt-8 text-xs text-muted">Payments (Stripe) are not wired in this starter — plans are display-only.</p>
    </main>
  )
}
