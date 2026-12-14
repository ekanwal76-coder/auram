import './globals.css'
import type { Metadata } from 'next'
import Providers from '@/components/providers'
export const metadata: Metadata = { title: 'Aurum Stories — AI stories that stand out', description: 'Create beautiful 24-hour stories with AI in seconds.' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&family=JetBrains+Mono:wght@600;700&family=Fraunces:wght@600;700&family=DM+Sans:wght@400;500&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('aurum-theme');if(t==='light')document.documentElement.classList.remove('dark')}catch(e){}` }} />
      </head>
      <body><Providers>{children}</Providers></body>
    </html>
  )
}
