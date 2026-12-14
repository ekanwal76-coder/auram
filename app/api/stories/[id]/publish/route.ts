import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { requireUser } from '@/lib/session'
import { Story } from '@/lib/models/Story'
export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const uid = await requireUser(); if (!uid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const now = new Date()
  const story = await Story.findOneAndUpdate(
    { _id: id, userId: uid },
    { status: 'live', publishedAt: now, expiresAt: new Date(now.getTime() + 24 * 3600 * 1000), slug: crypto.randomBytes(5).toString('hex') },
    { new: true }
  ).catch(() => null)
  return story ? NextResponse.json({ story }) : NextResponse.json({ error: 'Not found' }, { status: 404 })
}
