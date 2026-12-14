import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { connectDB } from '@/lib/db'
import { Story, StoryEvent } from '@/lib/models/Story'
export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const b = await req.json().catch(() => ({}))
  if (!['view', 'react', 'complete'].includes(b.type)) return NextResponse.json({ error: 'bad type' }, { status: 400 })
  await connectDB()
  const s = await Story.findOne({ slug, status: 'live', expiresAt: { $gt: new Date() } }).select('_id userId')
  if (!s) return NextResponse.json({ error: 'gone' }, { status: 410 })
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0] || 'local'
  const viewer = crypto.createHash('sha256').update(ip + (req.headers.get('user-agent') || '') + new Date().toDateString()).digest('hex').slice(0, 16)
  await StoryEvent.create({ storyId: s._id, ownerId: s.userId, type: b.type, emoji: b.type === 'react' ? String(b.emoji || '❤️').slice(0, 4) : undefined, hour: new Date().getUTCHours(), viewer })
  const field = b.type === 'view' ? 'stats.views' : b.type === 'react' ? 'stats.reactions' : 'stats.completed'
  await Story.updateOne({ _id: s._id }, { $inc: { [field]: 1 } })
  return NextResponse.json({ ok: true })
}
