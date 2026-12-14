import { NextResponse } from 'next/server'
import { z } from 'zod'
import { requireUser } from '@/lib/session'
import { User } from '@/lib/models/User'
import { STYLE_GRADIENTS } from '@/lib/theme'
import { cloudinaryReady, uploadToCloudinary } from '@/lib/cloudinary'
const S = z.object({ prompt: z.string().min(2).max(500), style: z.string().default('minimal') })
const STYLE_PROMPT: Record<string, string> = {
  minimal: 'minimal, soft light, lots of negative space', luxury: 'black marble, gold leaf, editorial luxury', education: 'clean illustration, paper texture, friendly',
  coding: 'dark IDE glow, neon code abstract', travel: 'golden-hour cinematic landscape', fitness: 'high-contrast motion, dramatic lighting', business: 'modern glass office, muted tones',
}
export async function POST(req: Request) {
  const uid = await requireUser()
  if (!uid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const p = S.safeParse(await req.json().catch(() => ({})))
  if (!p.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  const user = await User.findOneAndUpdate({ _id: uid, credits: { $gte: 3 } }, { $inc: { credits: -3 } }, { new: true })
  if (!user) return NextResponse.json({ error: 'Not enough credits' }, { status: 402 })
  const fallback = { type: 'gradient', value: STYLE_GRADIENTS[p.data.style] || STYLE_GRADIENTS.minimal }
  if (!process.env.OPENAI_API_KEY) return NextResponse.json({ background: fallback, provider: 'demo', credits: user.credits })
  try {
    const r = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({ model: 'gpt-image-1', prompt: `Vertical 9:16 story background, no text. ${p.data.prompt}. Style: ${STYLE_PROMPT[p.data.style] || ''}`, size: '1024x1536' }),
    })
    if (!r.ok) throw new Error(String(r.status))
    const b64 = (await r.json()).data[0].b64_json
    const uri = `data:image/png;base64,${b64}`
    const url = cloudinaryReady() ? await uploadToCloudinary(uri) : uri
    return NextResponse.json({ background: { type: 'image', value: `url(${url}) center/cover` }, provider: 'openai', credits: user.credits })
  } catch (e) {
    console.error('Image generation failed', e)
    return NextResponse.json({ background: fallback, provider: 'demo', credits: user.credits })
  }
}
