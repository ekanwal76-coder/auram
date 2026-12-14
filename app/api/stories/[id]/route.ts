import { NextResponse } from 'next/server'
import { requireUser } from '@/lib/session'
import { Story } from '@/lib/models/Story'
type Ctx = { params: Promise<{ id: string }> }
export async function GET(_: Request, { params }: Ctx) {
  const uid = await requireUser(); if (!uid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const story = await Story.findOne({ _id: id, userId: uid }).lean().catch(() => null)
  return story ? NextResponse.json({ story }) : NextResponse.json({ error: 'Not found' }, { status: 404 })
}
export async function PATCH(req: Request, { params }: Ctx) {
  const uid = await requireUser(); if (!uid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const b = await req.json().catch(() => ({}))
  const allowed: Record<string, unknown> = {}
  for (const k of ['title', 'slides', 'theme', 'caption', 'hashtags', 'emojis']) if (k in b) allowed[k] = b[k]
  const story = await Story.findOneAndUpdate({ _id: id, userId: uid }, allowed, { new: true }).catch(() => null)
  return story ? NextResponse.json({ story }) : NextResponse.json({ error: 'Not found' }, { status: 404 })
}
export async function DELETE(_: Request, { params }: Ctx) {
  const uid = await requireUser(); if (!uid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  await Story.deleteOne({ _id: id, userId: uid })
  return NextResponse.json({ ok: true })
}
