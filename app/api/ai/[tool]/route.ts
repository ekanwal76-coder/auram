import { NextResponse } from 'next/server'
import { z } from 'zod'
import { requireUser } from '@/lib/session'
import { User } from '@/lib/models/User'
import { runTool, TOOLS, type ToolId } from '@/lib/ai'
import { buildSlides } from '@/lib/slides'
const S = z.object({ input: z.string().min(2).max(6000), tone: z.string().max(40).optional(), language: z.string().max(40).optional(), background: z.string().optional() })
export async function POST(req: Request, { params }: { params: Promise<{ tool: string }> }) {
  const { tool } = await params
  if (!(tool in TOOLS)) return NextResponse.json({ error: 'Unknown tool' }, { status: 404 })
  const uid = await requireUser()
  if (!uid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const p = S.safeParse(await req.json().catch(() => ({})))
  if (!p.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  const def = TOOLS[tool as ToolId]
  const user = await User.findOneAndUpdate({ _id: uid, credits: { $gte: def.cost } }, { $inc: { credits: -def.cost } }, { new: true })
  if (!user) return NextResponse.json({ error: 'Not enough credits. Upgrade your plan.' }, { status: 402 })
  const { data, provider } = await runTool(tool as ToolId, p.data.input, { persona: user.persona, tone: p.data.tone, language: p.data.language })
  let built = null
  if (def.kind === 'story' && Array.isArray((data as any).slides)) built = buildSlides(data, { brandColors: user.brandKit?.colors, background: p.data.background })
  return NextResponse.json({ kind: def.kind, result: data, built, provider, credits: user.credits })
}
