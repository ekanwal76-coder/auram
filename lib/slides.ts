import { uid } from './utils'
import { buildTheme, gradientOf, type Mood } from './theme'

export type El = { id: string; type: 'text' | 'emoji' | 'sticker' | 'overlay'; text?: string; x: number; y: number; w?: number; h?: number; fontSize?: number; color?: string; bg?: string; font?: 'heading' | 'body'; weight?: number; align?: 'left' | 'center'; opacity?: number }
export type Slide = { id: string; durationMs: number; background: { type: 'gradient' | 'image'; value: string }; elements: El[] }

export function buildSlides(ai: any, opts: { brandColors?: string[]; background?: string } = {}) {
  const theme = buildTheme((ai.mood as Mood) || 'elegant', opts.brandColors)
  const bg = opts.background || gradientOf(theme.palette)
  const emojis: string[] = ai.emojis?.length ? ai.emojis : ['✨']
  const slides: Slide[] = (ai.slides || []).map((s: any, i: number) => ({
    id: uid(),
    durationMs: 5000,
    background: { type: 'gradient', value: bg },
    elements: [
      { id: uid(), type: 'emoji', text: emojis[i % emojis.length], x: 24, y: 90, fontSize: 44 },
      { id: uid(), type: 'text', text: s.headline, x: 24, y: 190, w: 312, fontSize: 34, color: theme.textColor, font: 'heading', weight: 700, align: 'left' },
      { id: uid(), type: 'text', text: s.body, x: 24, y: 330, w: 312, fontSize: 17, color: theme.textColor, font: 'body', weight: 400, align: 'left', opacity: 0.85 },
      { id: uid(), type: 'sticker', text: `${i + 1}/${ai.slides.length}`, x: 24, y: 560, fontSize: 12, bg: theme.palette[2], color: '#0A0A0A' },
    ],
  }))
  return { slides, theme }
}
