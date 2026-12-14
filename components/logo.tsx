import Link from 'next/link'
export default function Logo() {
  return <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold"><span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-b from-gold-300 to-gold-700 text-sm text-black">A</span>Aurum</Link>
}
