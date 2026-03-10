// src/components/layout/Navbar.tsx
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const links = [
  { href: '/servicos', label: 'Serviços' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/portfolio', label: 'Portfólio' },
  { href: '/contato', label: 'Contato' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between
      px-12 py-5 bg-bg/75 backdrop-blur-xl border-b border-white/[0.07]
      animate-fade-down">
      <Link href="/" className="font-display text-2xl font-extrabold tracking-tight text-text">
        Aspi<span className="text-accent">XeL</span>
      </Link>

      <ul className="hidden md:flex gap-9 list-none">
        {links.map(l => (
          <li key={l.href}>
            <Link
              href={l.href}
              className={cn(
                'text-sm font-medium transition-colors duration-200',
                pathname === l.href ? 'text-text' : 'text-muted hover:text-text'
              )}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="/orcamento"
        className="bg-accent text-black px-5 py-2.5 rounded-md font-semibold text-sm
          transition-all duration-200 hover:-translate-y-px"
        style={{ boxShadow: '0 0 20px rgba(0,229,255,0.3)' }}
      >
        Solicitar Orçamento
      </Link>
    </nav>
  )
}
