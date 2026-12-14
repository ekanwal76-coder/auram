import { NextResponse } from 'next/server'
import { requireUser } from '@/lib/session'
import { User } from '@/lib/models/User'
export async function GET() {
  const uid = await requireUser(); if (!uid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const u = await User.findById(uid).select('-passwordHash').lean()
  return NextResponse.json({ user: u })
}
export async function PATCH(req: Request) {
  const uid = await requireUser(); if (!uid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  const set: Record<string, unknown> = {}
  if (typeof b.name === 'string') set.name = b.name.slice(0, 60)
  if (['developer', 'designer', 'student', 'teacher', 'entrepreneur'].includes(b.persona)) set.persona = b.persona
  if (Array.isArray(b.brandColors) && b.brandColors.every((c: unknown) => typeof c === 'string' && /^#[0-9a-fA-F]{6}$/.test(c))) set['brandKit.colors'] = b.brandColors.slice(0, 3)
  if (typeof b.handle === 'string') set['brandKit.handle'] = b.handle.slice(0, 40)
  const u = await User.findByIdAndUpdate(uid, set, { new: true }).select('-passwordHash').lean()
  return NextResponse.json({ user: u })
}
