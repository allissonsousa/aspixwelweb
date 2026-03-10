// src/components/layout/Footer.tsx
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.07] py-12">
      <div className="max-w-7xl mx-auto px-12 flex items-center justify-between flex-wrap gap-5">
        <div>
          <Link href="/" className="font-display text-xl font-extrabold tracking-tight">
            Aspi<span className="text-accent">XeL</span>
          </Link>
          <p className="text-muted text-sm mt-2">© {new Date().getFullYear()} AspiXeL. Todos os direitos reservados.</p>
        </div>
        <ul className="flex gap-7 list-none">
          {[
            { href: '/servicos', label: 'Serviços' },
            { href: '/portfolio', label: 'Portfólio' },
            { href: '/sobre', label: 'Sobre' },
            { href: '/orcamento', label: 'Orçamento' },
            { href: '/contato', label: 'Contato' },
          ].map(l => (
            <li key={l.href}>
              <Link href={l.href} className="text-muted text-sm hover:text-text transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
