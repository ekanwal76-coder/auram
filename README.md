# Aurum Stories — AI Story Generator (Next.js 15)

Next.js 15 (App Router) · TypeScript · Tailwind · Framer Motion · MongoDB (Mongoose) · NextAuth · OpenAI / Gemini · Cloudinary

## Run in VS Code (5 steps)

1. Install Node.js 20+ and MongoDB (or use Docker: `docker compose up -d`, or a free MongoDB Atlas URI).
2. `npm install`
3. Copy `.env.example` to `.env.local`, then set `MONGODB_URI` and `NEXTAUTH_SECRET`
   (generate one: `openssl rand -base64 32`).
4. `npm run dev`
5. Open http://localhost:3000 → Register → you get 50 free credits.

**No AI key needed to try it:** without `OPENAI_API_KEY` / `GEMINI_API_KEY` the app uses a built-in demo generator.
Add a key in `.env.local` for real AI. Add Cloudinary keys to store AI images there.

## What's included
- Pages: Landing, Features, Pricing, Login/Register, Dashboard, Generator, Tools (11 AI tools), Editor, Analytics, Profile, Settings, public Story viewer `/s/[slug]`
- Auth: email+password (bcrypt, JWT sessions) + optional Google
- Editor: drag & drop, text size/color/font, emojis, stickers, overlays, gradients, multi-slide, autosave
- 24h stories: publish sets `expiresAt = now + 24h`; viewer returns "ended" after; `/api/cron/expire` (vercel.json cron) + lazy expiry
- Analytics: views, reactions, engagement, best performing, recommended posting hour
- Credits: atomic deduction per AI call (Free = 50 credits)

## Not included yet
Stripe billing (pricing page is display-only), MP4 export, server-side speech-to-text (voice uses the browser's Web Speech API, best in Chrome), tests.

## Structure
```
app/(marketing) (auth) (app)   pages        app/api   route handlers
app/s/[slug]                   public viewer
lib/ai.ts                      OpenAI→Gemini→demo gateway + 12-tool registry
lib/theme.ts slides.ts         theme engine + slide builder
lib/models                     User, Story, StoryEvent
components/                    ui, sidebar, story/slide-view
```
