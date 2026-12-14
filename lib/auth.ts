import type { NextAuthOptions } from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import Google from 'next-auth/providers/google'
import bcrypt from 'bcryptjs'
import { connectDB } from './db'
import { User } from './models/User'

const providers: NextAuthOptions['providers'] = [
  Credentials({
    name: 'Email',
    credentials: { email: {}, password: {} },
    async authorize(c) {
      if (!c?.email || !c?.password) return null
      await connectDB()
      const u = await User.findOne({ email: c.email.toLowerCase() })
      if (!u?.passwordHash) return null
      if (!(await bcrypt.compare(c.password, u.passwordHash))) return null
      return { id: String(u._id), name: u.name, email: u.email, image: u.image }
    },
  }),
]
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(Google({ clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET }))
}

export const authOptions: NextAuthOptions = {
  providers,
  session: { strategy: 'jwt' },
  pages: { signIn: '/login' },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === 'google' && user.email) {
        await connectDB()
        await User.findOneAndUpdate(
          { email: user.email.toLowerCase() },
          { $setOnInsert: { name: user.name, image: user.image, credits: 50 } },
          { upsert: true }
        )
      }
      return true
    },
    async jwt({ token, user }) {
      if (user || !token.id) {
        await connectDB()
        const u = await User.findOne({ email: (user?.email || token.email || '').toLowerCase() }).select('_id')
        if (u) token.id = String(u._id)
      }
      return token
    },
    async session({ session, token }) {
      if (token.id) session.user.id = token.id
      return session
    },
  },
}
