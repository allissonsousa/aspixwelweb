// src/app/page.tsx
import { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import { prisma } from '@/lib/prisma'

export const metadata: Metadata = {
  title: 'AspiXeL — Desenvolvimento Web & Sistemas sob Medida',
}

export default async function HomePage() {
  // Busca avaliações aprovadas do banco
  const avaliacoes = await prisma.avaliacao.findMany({
    where: { aprovada: true, deletada: false },
    orderBy: { createdAt: 'desc' },
    take: 3,
    select: { id: true, nome: true, empresa: true, nota: true, comentario: true },
  })

  const mediaAv = avaliacoes.length
    ? (avaliacoes.reduce((s, a) => s + a.nota, 0) / avaliacoes.length).toFixed(1)
    : '9.8'

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 pt-36 pb-20">
          {/* Orbs */}
          <div className="fixed w-[600px] h-[600px] -top-48 -left-48 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.12) 0%, transparent 70%)', filter: 'blur(120px)' }} />
          <div className="fixed w-[500px] h-[500px] -bottom-24 -right-24 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(123,97,255,0.12) 0%, transparent 70%)', filter: 'blur(120px)' }} />

          <div className="inline-flex items-center gap-2 bg-accent/[0.08] border border-accent/20 rounded-full px-4 py-1.5 text-accent text-xs font-semibold tracking-widest uppercase mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-dot" />
            Desenvolvimento Web & Sistemas
          </div>

          <h1 className="font-display font-extrabold text-5xl md:text-7xl tracking-tight leading-[1.05] max-w-4xl mb-6">
            Seu negócio merece<br />
            <span className="text-accent">presença digital</span><br />
            <span className="text-muted">de alto impacto.</span>
          </h1>

          <p className="text-muted text-lg max-w-xl leading-relaxed mb-11">
            Desenvolvemos sites, e-commerces e sistemas sob medida para empresas que querem crescer. Da ideia ao ar, com qualidade e prazo garantidos.
          </p>

          <div className="flex gap-4 flex-wrap justify-center">
            <a href="/orcamento" className="btn-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18"><path d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              Pedir Orçamento Grátis
            </a>
            <a href="/portfolio" className="btn-secondary">Ver Portfólio</a>
          </div>
        </section>

        {/* Stats */}
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 border-t border-b border-white/[0.07]">
          {[
            { n: '+50', l: 'Projetos entregues' },
            { n: '98%', l: 'Clientes satisfeitos' },
            { n: '3x', l: 'Mais conversões médias' },
            { n: '24h', l: 'Suporte pós-entrega' },
          ].map(s => (
            <div key={s.l} className="bg-bg text-center py-8 border-r border-white/[0.07] last:border-r-0 hover:bg-surface transition-colors">
              <div className="font-display text-4xl font-extrabold text-accent leading-none">{s.n}</div>
              <div className="text-muted text-sm mt-2">{s.l}</div>
            </div>
          ))}
        </div>

        {/* Avaliações */}
        <section className="relative z-10 py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
              <div>
                <span className="section-label">Avaliações</span>
                <h2 className="font-display text-4xl font-extrabold tracking-tight">O que nossos clientes dizem</h2>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-display text-5xl font-extrabold text-accent">{mediaAv}</span>
                <div>
                  <div className="text-yellow-400">★★★★★</div>
                  <div className="text-muted text-xs">média de avaliações</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-5 mb-10">
              {avaliacoes.map(a => (
                <div key={a.id} className="card-surface p-7 hover:border-accent/20 hover:-translate-y-1 transition-all duration-200">
                  <div className="text-yellow-400 text-sm mb-3">{'★'.repeat(Math.round(a.nota / 2))}</div>
                  <p className="text-muted text-sm leading-relaxed italic mb-5">"{a.comentario}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-sm text-white"
                      style={{ background: 'linear-gradient(135deg, #7B61FF, #00E5FF)' }}>
                      {(a.nome || 'A').charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{a.nome || 'Anônimo'}</div>
                      {a.empresa && <div className="text-muted text-xs">{a.empresa}</div>}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <a href="/sobre#avaliacoes" className="btn-secondary text-sm">
                Ver todas as avaliações →
              </a>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative z-10 py-28 text-center px-6 border-t border-white/[0.07]">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 800px 400px at 50% 50%, rgba(0,229,255,0.05), transparent)' }} />
          <span className="section-label">Vamos começar?</span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight max-w-xl mx-auto mb-4">
            Pronto para transformar sua ideia em realidade?
          </h2>
          <p className="text-muted max-w-md mx-auto mb-10">Entre em contato agora. A primeira conversa é gratuita e sem compromisso.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
              target="_blank"
              className="inline-flex items-center gap-2 bg-[#25D366] text-black font-bold px-7 py-3.5 rounded-lg transition-all hover:-translate-y-0.5"
              style={{ boxShadow: '0 0 20px rgba(37,211,102,0.3)' }}>
              💬 Falar no WhatsApp
            </a>
            <a href="/orcamento" className="btn-secondary">Solicitar Orçamento</a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
