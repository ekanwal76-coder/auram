'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'
import { LayoutDashboard, Sparkles, Wrench, BarChart3, User, Settings, LogOut } from 'lucide-react'
import Logo from './logo'
import ThemeToggle from './theme-toggle'
import { cn } from '@/lib/utils'
const items = [
  { href: '/dashboard', l: 'Dashboard', i: LayoutDashboard }, { href: '/generate', l: 'Generate', i: Sparkles }, { href: '/tools/rewrite', l: 'AI Tools', i: Wrench },
  { href: '/analytics', l: 'Analytics', i: BarChart3 }, { href: '/profile', l: 'Profile', i: User }, { href: '/settings', l: 'Settings', i: Settings },
]
export default function Sidebar({ name }: { name: string }) {
  const path = usePathname()
  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-line p-5 md:flex">
        <Logo />
        <nav className="mt-8 flex-1 space-y-1">{items.map((it) => (
          <Link key={it.href} href={it.href} className={cn('flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted transition hover:bg-black/5 dark:hover:bg-white/10', path.startsWith(it.href.split('/').slice(0, 2).join('/')) && 'bg-black/5 text-[var(--fg)] dark:bg-white/10')}><it.i className="h-4 w-4" />{it.l}</Link>
        ))}</nav>
        <div className="flex items-center justify-between"><span className="truncate text-xs text-muted">{name}</span><div className="flex"><ThemeToggle /><button onClick={() => signOut({ callbackUrl: '/' })} aria-label="Log out" className="grid h-9 w-9 place-items-center rounded-full hover:bg-black/5 dark:hover:bg-white/10"><LogOut className="h-4 w-4" /></button></div></div>
      </aside>
      <nav className="glass fixed inset-x-3 bottom-3 z-40 flex justify-around rounded-full p-2 md:hidden">{items.map((it) => <Link key={it.href} href={it.href} aria-label={it.l} className="grid h-10 w-10 place-items-center rounded-full"><it.i className="h-5 w-5" /></Link>)}</nav>
    </>
  )
}
