import crypto from 'crypto'
export const cloudinaryReady = () => !!(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET)
export async function uploadToCloudinary(dataUri: string) {
  const ts = Math.floor(Date.now() / 1000)
  const folder = 'aurum'
  const sig = crypto.createHash('sha1').update(`folder=${folder}&timestamp=${ts}${process.env.CLOUDINARY_API_SECRET}`).digest('hex')
  const fd = new FormData()
  fd.append('file', dataUri); fd.append('api_key', process.env.CLOUDINARY_API_KEY!); fd.append('timestamp', String(ts)); fd.append('folder', folder); fd.append('signature', sig)
  const r = await fetch(`https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload`, { method: 'POST', body: fd })
  if (!r.ok) throw new Error('Cloudinary upload failed')
  return (await r.json()).secure_url as string
}
