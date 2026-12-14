import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { Story } from '@/lib/models/Story'
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  await connectDB()
  const s = await Story.findOne({ slug }).lean<any>()
  if (!s) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  if (s.status !== 'live' || !s.expiresAt || new Date(s.expiresAt) <= new Date()) {
    if (s.status === 'live') await Story.updateOne({ _id: s._id }, { status: 'expired' })
    return NextResponse.json({ error: 'expired' }, { status: 410 })
  }
  return NextResponse.json({ story: { title: s.title, slides: s.slides, theme: s.theme, caption: s.caption, expiresAt: s.expiresAt, stats: s.stats } })
}
