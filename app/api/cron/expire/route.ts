import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { Story } from '@/lib/models/Story'
export async function GET(req: Request) {
  const auth = req.headers.get('authorization')
  if (process.env.CRON_SECRET && auth !== `Bearer ${process.env.CRON_SECRET}`) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectDB()
  const r = await Story.updateMany({ status: 'live', expiresAt: { $lte: new Date() } }, { status: 'expired' })
  return NextResponse.json({ expired: r.modifiedCount })
}
