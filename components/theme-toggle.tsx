'use client'
import { Moon, Sun } from 'lucide-react'
export default function ThemeToggle() {
  const toggle = () => {
    const d = document.documentElement.classList.toggle('dark')
    try { localStorage.setItem('aurum-theme', d ? 'dark' : 'light') } catch {}
  }
  return (
    <button onClick={toggle} aria-label="Toggle theme" className="grid h-9 w-9 place-items-center rounded-full hover:bg-black/5 dark:hover:bg-white/10">
      <Sun className="hidden h-4 w-4 dark:block" /><Moon className="h-4 w-4 dark:hidden" />
    </button>
  )
}
