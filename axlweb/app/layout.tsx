// src/app/layout.tsx
import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '600', '700', '800'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500'],
})

export const metadata: Metadata = {
  title: { default: 'AspiXeL — Desenvolvimento Web & Sistemas sob Medida', template: '%s — AspiXeL' },
  description: 'Transformamos ideias em soluções digitais. Sites, e-commerce e sistemas sob medida para empresas que querem crescer.',
  keywords: ['desenvolvimento web', 'sites profissionais', 'e-commerce', 'sistemas sob medida', 'Belo Horizonte', 'Minas Gerais'],
  authors: [{ name: 'AspiXeL' }],
  creator: 'AspiXeL',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'AspiXeL',
    title: 'AspiXeL — Desenvolvimento Web & Sistemas sob Medida',
    description: 'Transformamos ideias em soluções digitais.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="bg-bg text-text font-body antialiased overflow-x-hidden">
        {/* Grid background */}
        <div className="fixed inset-0 z-0 pointer-events-none bg-grid-pattern bg-grid opacity-100" />
        {/* Noise overlay */}
        <div className="fixed inset-0 z-[9999] pointer-events-none opacity-[0.35]"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")` }} />
        {children}
      </body>
    </html>
  )
}
