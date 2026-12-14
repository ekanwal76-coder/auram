import Link from 'next/link'
import Logo from '@/components/logo'
import ThemeToggle from '@/components/theme-toggle'
import { buttonClass } from '@/components/ui/button'
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-50 mx-auto mt-4 flex h-14 max-w-5xl items-center justify-between rounded-full px-5 glass">
        <Logo />
        <nav className="hidden gap-7 text-sm text-muted md:flex">
          <Link href="/features" className="hover:text-[var(--fg)]">Features</Link>
          <Link href="/pricing" className="hover:text-[var(--fg)]">Pricing</Link>
        </nav>
        <div className="flex items-center gap-2"><ThemeToggle /><Link href="/login" className={buttonClass({ variant: 'ghost', size: 'sm' })}>Log in</Link><Link href="/register" className={buttonClass({ size: 'sm' })}>Start free</Link></div>
      </header>
      {children}
      <footer className="border-t border-line py-10 text-center text-sm text-muted">© {new Date().getFullYear()} Aurum Stories. Crafted for creators.</footer>
    </div>
  )
}
