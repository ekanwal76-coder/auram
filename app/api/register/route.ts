import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { connectDB } from '@/lib/db'
import { User } from '@/lib/models/User'
const S = z.object({ name: z.string().min(2).max(60), email: z.string().email(), password: z.string().min(8).max(100), persona: z.enum(['developer', 'designer', 'student', 'teacher', 'entrepreneur']).default('developer') })
export async function POST(req: Request) {
  const p = S.safeParse(await req.json().catch(() => ({})))
  if (!p.success) return NextResponse.json({ error: 'Check your details (password min 8 chars).' }, { status: 400 })
  await connectDB()
  const email = p.data.email.toLowerCase()
  if (await User.findOne({ email })) return NextResponse.json({ error: 'Email already registered.' }, { status: 409 })
  await User.create({ name: p.data.name, email, persona: p.data.persona, passwordHash: await bcrypt.hash(p.data.password, 10) })
  return NextResponse.json({ ok: true })
}
