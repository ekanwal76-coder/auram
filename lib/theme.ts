export type Mood = 'calm' | 'bold' | 'playful' | 'elegant' | 'technical' | 'warm' | 'energetic'
export type Theme = { mood: Mood; palette: string[]; headingFont: string; bodyFont: string; textColor: string }
const TABLE: Record<Mood, Omit<Theme, 'mood' | 'textColor'>> = {
  elegant: { palette: ['#0A0A0A', '#2A2208', '#D4AF37'], headingFont: 'Playfair Display', bodyFont: 'Inter' },
  technical: { palette: ['#05070A', '#0B1F17', '#34D399'], headingFont: 'JetBrains Mono', bodyFont: 'Inter' },
  bold: { palette: ['#111111', '#3B0A0A', '#F43F5E'], headingFont: 'Space Grotesk', bodyFont: 'Inter' },
  warm: { palette: ['#2B1408', '#7C2D12', '#FBBF24'], headingFont: 'Fraunces', bodyFont: 'DM Sans' },
  calm: { palette: ['#EEF2F7', '#DCE6F2', '#94A3B8'], headingFont: 'Inter', bodyFont: 'Inter' },
  playful: { palette: ['#4C1D95', '#BE185D', '#F59E0B'], headingFont: 'Space Grotesk', bodyFont: 'DM Sans' },
  energetic: { palette: ['#0F172A', '#1D4ED8', '#22D3EE'], headingFont: 'Space Grotesk', bodyFont: 'Inter' },
}
const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export function buildTheme(mood: Mood, brandColors?: string[]): Theme {
  const t = TABLE[mood] || TABLE.elegant
  const palette = brandColors && brandColors.length >= 3 ? brandColors.slice(0, 3) : t.palette
  return { mood, ...t, palette, textColor: lum(palette[0]) > 0.45 ? '#0A0A0A' : '#FFFFFF' }
}
export const gradientOf = (p: string[]) => `linear-gradient(160deg, ${p[0]} 0%, ${p[1]} 60%, ${p[2]} 140%)`
export const STYLE_GRADIENTS: Record<string, string> = {
  minimal: 'linear-gradient(160deg,#F5F5F4,#E7E5E4)',
  luxury: 'linear-gradient(160deg,#0A0A0A,#2A2208 60%,#D4AF37 140%)',
  education: 'linear-gradient(160deg,#1E3A8A,#3B82F6)',
  coding: 'linear-gradient(160deg,#05070A,#0B1F17 60%,#34D399 150%)',
  travel: 'linear-gradient(160deg,#F97316,#EC4899 60%,#6366F1)',
  fitness: 'linear-gradient(160deg,#111,#7F1D1D 60%,#F43F5E 150%)',
  business: 'linear-gradient(160deg,#0F172A,#334155)',
}
export const STYLES = Object.keys(STYLE_GRADIENTS)
