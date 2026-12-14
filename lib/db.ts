import mongoose from 'mongoose'
const uri = process.env.MONGODB_URI
let cached = (global as any).__mongoose as { conn?: typeof mongoose; promise?: Promise<typeof mongoose> } | undefined
if (!cached) cached = (global as any).__mongoose = {}
export async function connectDB() {
  if (!uri) throw new Error('MONGODB_URI is not set. Copy .env.example to .env.local')
  if (cached!.conn) return cached!.conn
  cached!.promise ||= mongoose.connect(uri, { bufferCommands: false })
  cached!.conn = await cached!.promise
  return cached!.conn
}
