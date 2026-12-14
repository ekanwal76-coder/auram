import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import Sidebar from '@/components/sidebar'
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const s = await getServerSession(authOptions)
  if (!s?.user) redirect('/login')
  return (
    <div className="min-h-screen md:flex">
      <Sidebar name={s.user.name || s.user.email || ''} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 pb-24 md:px-10">{children}</main>
    </div>
  )
}
