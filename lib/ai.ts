// Provider-agnostic AI gateway: OpenAI -> Gemini -> built-in demo generator.
export type ToolId = 'story' | 'quote' | 'rewrite' | 'improve' | 'translate' | 'battle' | 'resume' | 'timeline' | 'announcement' | 'linkedin' | 'marketing' | 'launch'

const STORY_SHAPE = `Return ONLY JSON: {"slides":[{"headline":string(<=60 chars),"body":string(<=140 chars),"visualPrompt":string}],"caption":string,"hashtags":string[](max 10, no #),"emojis":string[](max 6),"mood":"calm|bold|playful|elegant|technical|warm|energetic"} with 3-5 slides.`
const PERSONAS: Record<string, string> = {
  developer: 'Voice: concise, technical, build-in-public.',
  designer: 'Voice: visual, process-led, tasteful.',
  student: 'Voice: relatable, goal-oriented, honest.',
  teacher: 'Voice: clear, encouraging, structured.',
  entrepreneur: 'Voice: outcome-driven, confident, social proof.',
}
export const TOOLS: Record<ToolId, { label: string; desc: string; cost: number; kind: 'story' | 'quote' | 'text' | 'battle'; placeholder: string; system: string }> = {
  story: { label: 'Story Generator', desc: 'Prompt to full story', cost: 1, kind: 'story', placeholder: 'e.g. 5 habits that made me a better developer', system: `You write viral 24-hour social stories. ${STORY_SHAPE}` },
  quote: { label: 'Quote Generator', desc: 'Inspirational quotes in your tone', cost: 1, kind: 'quote', placeholder: 'Topic, e.g. discipline', system: 'Write 5 original short quotes in the requested tone. Return ONLY JSON: {"quotes":string[]}' },
  rewrite: { label: 'Story Rewrite', desc: 'Same idea, fresh words', cost: 1, kind: 'text', placeholder: 'Paste your story text', system: 'Rewrite the text with fresh wording, same meaning, punchier. Return ONLY JSON: {"text":string}' },
  improve: { label: 'Story Improve', desc: 'Sharper hook and flow', cost: 1, kind: 'text', placeholder: 'Paste your story text', system: 'Improve the text: stronger hook, clearer, shorter. Return ONLY JSON: {"text":string,"changes":string[]}' },
  translate: { label: 'Story Translator', desc: 'Translate with tone preserved', cost: 1, kind: 'text', placeholder: 'Text to translate. First line: target language, e.g. "Urdu:" then text', system: 'Translate the text into the language named at the start of the input (before the first colon or newline), preserving tone. Return ONLY JSON: {"text":string}' },
  battle: { label: 'Story Battle', desc: 'Two versions, one winner', cost: 2, kind: 'battle', placeholder: 'Topic to battle over', system: 'Write two different story texts (A and B) on the topic, judge which is more engaging. Return ONLY JSON: {"a":string,"b":string,"winner":"A"|"B","reason":string}' },
  resume: { label: 'Resume To Story', desc: 'Turn a CV into a story', cost: 2, kind: 'story', placeholder: 'Paste your resume text', system: `Turn this resume into a compelling personal-brand story. ${STORY_SHAPE}` },
  timeline: { label: 'Achievement Timeline', desc: 'Milestones as slides', cost: 2, kind: 'story', placeholder: 'List your achievements with years', system: `Turn these achievements into a chronological timeline story, one milestone per slide. ${STORY_SHAPE}` },
  announcement: { label: 'School Announcement', desc: 'Events, notices, results', cost: 1, kind: 'story', placeholder: 'e.g. Annual sports day, Friday 9am, ground A', system: `Write a clear, friendly school announcement story with who/what/when/where. ${STORY_SHAPE}` },
  linkedin: { label: 'LinkedIn Story', desc: 'Professional thought-leadership', cost: 1, kind: 'story', placeholder: 'Topic or lesson to share', system: `Write a professional LinkedIn-style story with a strong hook and a takeaway. ${STORY_SHAPE}` },
  marketing: { label: 'Marketing Story', desc: 'Promote product or offer', cost: 1, kind: 'story', placeholder: 'Product + audience + offer', system: `Write a persuasive marketing story with problem, solution, proof, CTA. ${STORY_SHAPE}` },
  launch: { label: 'Product Launch Story', desc: 'Announce your launch', cost: 2, kind: 'story', placeholder: 'Product name, what it does, launch date', system: `Write a product-launch story sequence: teaser, problem, reveal, features, CTA. ${STORY_SHAPE}` },
}

function demo(tool: ToolId, input: string, tone: string) {
  const t = input.trim().replace(/\s+/g, ' ')
  const short = t.length > 50 ? t.slice(0, 47) + '…' : t
  const kind = TOOLS[tool].kind
  if (kind === 'quote') return { quotes: [`${short}: start before you feel ready.`, 'Small steps, repeated daily, become unstoppable.', 'Discipline is choosing what you want most over what you want now.', 'Quiet progress is still progress.', 'Make today the proof of who you are becoming.'].map((q) => (tone ? `${q}` : q)) }
  if (kind === 'battle') return { a: `Version A: ${short} is a journey, not a destination. Show up daily.`, b: `Version B: Nobody told me ${short} would change everything. Here is what I learned.`, winner: 'B', reason: 'B opens with a curiosity hook and a personal angle.' }
  if (kind === 'text') return { text: tool === 'translate' ? t : `${t}`.replace(/\.$/, '') + ' — sharper, shorter, stronger.', changes: ['Stronger opening hook', 'Removed filler words'] }
  const moods = ['elegant', 'technical', 'bold', 'warm', 'energetic']
  return {
    slides: [
      { headline: short || 'Your story starts here', body: 'A bold opening that stops the scroll in under two seconds.', visualPrompt: 'abstract gold gradient' },
      { headline: 'Why it matters', body: 'One honest insight your audience can use today.', visualPrompt: 'minimal workspace' },
      { headline: 'The key idea', body: 'Keep it simple. Keep it repeatable. Keep going.', visualPrompt: 'light rays' },
      { headline: 'Your move', body: 'Save this, share it, and start today.', visualPrompt: 'sunrise' },
    ],
    caption: `${short} — save this for later and tell me what you think.`,
    hashtags: ['story', 'growth', 'motivation', 'creator', 'mindset', 'dailyhabits'],
    emojis: ['✨', '🚀', '💡', '🔥'],
    mood: moods[t.length % moods.length],
  }
}

async function openai(system: string, user: string) {
  const r = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({ model: process.env.OPENAI_MODEL || 'gpt-4o-mini', response_format: { type: 'json_object' }, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] }),
  })
  if (!r.ok) throw new Error(`OpenAI ${r.status}`)
  return JSON.parse((await r.json()).choices[0].message.content)
}
async function gemini(system: string, user: string) {
  const m = process.env.GEMINI_MODEL || 'gemini-1.5-flash'
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${process.env.GEMINI_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ parts: [{ text: user }] }], generationConfig: { responseMimeType: 'application/json' } }),
  })
  if (!r.ok) throw new Error(`Gemini ${r.status}`)
  return JSON.parse((await r.json()).candidates[0].content.parts[0].text)
}

export async function runTool(tool: ToolId, input: string, opts: { persona?: string; tone?: string; language?: string } = {}) {
  const def = TOOLS[tool]
  const system = `${def.system} ${opts.persona ? PERSONAS[opts.persona] || '' : ''} ${opts.tone ? `Tone: ${opts.tone}.` : ''} ${opts.language ? `Write in ${opts.language}.` : ''}`.trim()
  try {
    if (process.env.OPENAI_API_KEY) return { data: await openai(system, input), provider: 'openai' }
    if (process.env.GEMINI_API_KEY) return { data: await gemini(system, input), provider: 'gemini' }
  } catch (e) {
    console.error('AI provider failed, using demo output:', e)
  }
  return { data: demo(tool, input, opts.tone || ''), provider: 'demo' }
}
