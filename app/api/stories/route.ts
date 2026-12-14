import { NextResponse } from 'next/server'
import { requireUser } from '@/lib/session'
import { Story } from '@/lib/models/Story'
export async function GET() {
  const uid = await requireUser()
  if (!uid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await Story.updateMany({ userId: uid, status: 'live', expiresAt: { $lte: new Date() } }, { status: 'expired' })
  const stories = await Story.find({ userId: uid }).sort({ createdAt: -1 }).limit(100).lean()
  return NextResponse.json({ stories })
}
export async function POST(req: Request) {
  const uid = await requireUser()
  if (!uid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  const story = await Story.create({ userId: uid, title: b.title || 'Untitled story', prompt: b.prompt, mode: b.mode, style: b.style, slides: b.slides || [], theme: b.theme || {}, caption: b.caption, hashtags: b.hashtags || [], emojis: b.emojis || [] })
  return NextResponse.json({ story })
}
