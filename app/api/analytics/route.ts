import { NextResponse } from 'next/server'
import mongoose from 'mongoose'
import { requireUser } from '@/lib/session'
import { Story, StoryEvent } from '@/lib/models/Story'
export async function GET() {
  const uid = await requireUser(); if (!uid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const owner = new mongoose.Types.ObjectId(uid)
  const stories = await Story.find({ userId: owner }).select('title status stats expiresAt').lean<any[]>()
  const totals = stories.reduce((a, s) => ({ views: a.views + (s.stats?.views || 0), reactions: a.reactions + (s.stats?.reactions || 0), completed: a.completed + (s.stats?.completed || 0) }), { views: 0, reactions: 0, completed: 0 })
  const byHourRaw = await StoryEvent.aggregate([{ $match: { ownerId: owner, type: 'view' } }, { $group: { _id: '$hour', n: { $sum: 1 } } }])
  const byHour = Array.from({ length: 24 }, (_, h) => byHourRaw.find((x) => x._id === h)?.n || 0)
  const best = byHour.some((n) => n > 0) ? byHour.indexOf(Math.max(...byHour)) : null
  const top = [...stories].sort((a, b) => (b.stats?.views || 0) + (b.stats?.reactions || 0) * 3 - ((a.stats?.views || 0) + (a.stats?.reactions || 0) * 3)).slice(0, 5)
  return NextResponse.json({
    totals: { ...totals, stories: stories.length, live: stories.filter((s) => s.status === 'live').length, engagement: totals.views ? Math.round(((totals.reactions + totals.completed) / totals.views) * 100) : 0 },
    byHour, bestHourUTC: best, top,
  })
}
