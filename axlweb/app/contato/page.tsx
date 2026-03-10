// src/app/contato/page.tsx
import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import ContatoClient from '@/components/sections/ContatoClient'

export const metadata: Metadata = {
  title: 'Contato',
  description:
    'Entre em contato com a AspiXeL. WhatsApp, e-mail ou formulário direto. Respondemos em até 24 horas.',
}

export default function ContatoPage() {
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5531999999999'

  return (
    <>
      <Navbar />
      <main className="relative">
        {/* Orbs */}
        <div
          className="fixed w-[550px] h-[550px] top-[-100px] right-[-100px] rounded-full pointer-events-none z-0"
          style={{ background: 'radial-gradient(circle, rgba(123,97,255,0.1) 0%, transparent 70%)', filter: 'blur(130px)' }}
        />
        <div
          className="fixed w-[400px] h-[400px] bottom-[-80px] left-[-80px] rounded-full pointer-events-none z-0"
          style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.08) 0%, transparent 70%)', filter: 'blur(130px)' }}
        />

        {/* Hero */}
        <section className="relative z-10 pt-40 pb-16 px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label">Fale conosco</span>
              <h1 className="font-display font-extrabold text-[clamp(2.4rem,5vw,4rem)] tracking-[-0.03em] leading-[1.05] mb-5">
                Vamos conversar
                <br />
                sobre o seu
                <br />
                <span className="text-accent">projeto.</span>
              </h1>
              <p className="text-muted leading-[1.8] max-w-md mb-8">
                Sem robôs, sem scripts. Você fala direto com quem vai fazer o seu projeto.
              </p>
              <div className="inline-flex items-center gap-2.5 bg-[#28C840]/[0.08] border border-[#28C840]/20 rounded-lg px-4 py-3 text-[#28C840] text-sm">
                <span className="w-2 h-2 rounded-full bg-[#28C840] animate-pulse-dot flex-shrink-0" />
                Online agora · Resposta em até 24h úteis
              </div>
            </div>

            {/* Channel cards */}
            <div className="flex flex-col gap-3">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.external ? '_blank' : undefined}
                  rel={c.external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-5 bg-surface border border-white/[0.07] rounded-2xl px-6 py-5 relative overflow-hidden transition-all duration-200 hover:border-white/[0.14] hover:bg-[#1A2230] hover:translate-x-1"
                >
                  <div
                    className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-full transition-opacity duration-200"
                    style={{ background: c.color, opacity: 0.8 }}
                  />
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: `${c.color}15` }}
                  >
                    {c.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[0.7rem] font-semibold tracking-[0.08em] uppercase mb-0.5" style={{ color: c.color }}>
                      {c.label}
                    </div>
                    <div className="font-display font-bold text-sm truncate">{c.value}</div>
                    <div className="text-muted text-xs mt-0.5">{c.hint}</div>
                  </div>
                  <svg
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    width="16" height="16"
                    className="text-muted transition-all duration-200 group-hover:text-text group-hover:translate-x-1 flex-shrink-0"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Form + Map + FAQ */}
        <ContatoClient waNumber={waNumber} />

        {/* Hours strip */}
        <section className="relative z-10 border-t border-white/[0.07] py-16 px-6 bg-bg-2">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.07] border border-white/[0.07] rounded-2xl overflow-hidden">
            {hoursItems.map((h, i) => (
              <div key={h.title} className="px-9 py-8 relative">
                <div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{ background: ['#00E5FF', '#7B61FF', '#25D366'][i] }}
                />
                <div className="text-2xl mb-3">{h.icon}</div>
                <h3 className="font-display font-bold mb-2">{h.title}</h3>
                <p
                  className="text-muted text-sm leading-[1.7]"
                  dangerouslySetInnerHTML={{ __html: h.body }}
                />
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  )
}

/* ── Static data ─────────────────────────────────────────── */

const channels = [
  {
    label: 'WhatsApp',
    value: '(31) 9 9999-9999',
    hint: 'Resposta em minutos · Canal preferido',
    href: 'https://wa.me/5531999999999?text=Olá!%20Gostaria%20de%20falar%20sobre%20um%20projeto.',
    icon: '💬',
    color: '#25D366',
    external: true,
  },
  {
    label: 'E-mail',
    value: 'contato@aspixel.com.br',
    hint: 'Para propostas e documentos formais',
    href: 'mailto:contato@aspixel.com.br',
    icon: '✉️',
    color: '#00E5FF',
    external: false,
  },
  {
    label: 'Instagram',
    value: '@aspixel',
    hint: 'Portfólio, bastidores e novidades',
    href: 'https://instagram.com/aspixel',
    icon: '📸',
    color: '#E1306C',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'AspiXeL',
    hint: 'Conexões profissionais e B2B',
    href: 'https://linkedin.com/company/aspixel',
    icon: '💼',
    color: '#0A66C2',
    external: true,
  },
]

const hoursItems = [
  {
    icon: '🕐',
    title: 'Horário de Atendimento',
    body: '<strong class="text-text">Segunda a Sexta</strong><br/>09h00 às 18h00<br/><span class="text-xs">Fuso horário de Brasília (GMT-3)</span>',
  },
  {
    icon: '⚡',
    title: 'Tempo de Resposta',
    body: '<strong class="text-text">WhatsApp:</strong> até 2 horas<br/><strong class="text-text">E-mail:</strong> até 24h úteis<br/><strong class="text-text">Formulário:</strong> até 24h úteis',
  },
  {
    icon: '🤝',
    title: 'Reuniões Online',
    body: 'Disponíveis via <strong class="text-text">Google Meet</strong> ou <strong class="text-text">Zoom</strong><br/>Agendadas após o primeiro contato',
  },
]
