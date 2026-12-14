import { getServerSession } from 'next-auth'
import { authOptions } from './auth'
import { connectDB } from './db'
export async function requireUser() {
  const s = await getServerSession(authOptions)
  if (!s?.user?.id) return null
  await connectDB()
  return s.user.id
}
