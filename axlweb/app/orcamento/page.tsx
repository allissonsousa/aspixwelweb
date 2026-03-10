// src/app/orcamento/page.tsx
import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import OrcamentoForm from '@/components/sections/OrcamentoForm'

export const metadata: Metadata = {
  title: 'Orçamento Gratuito',
  description:
    'Solicite um orçamento gratuito para seu projeto web. Processo simples em 5 passos, resposta em até 24 horas.',
}

export default function OrcamentoPage() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen">
        {/* Orbs */}
        <div
          className="fixed w-[500px] h-[500px] top-0 left-[-150px] rounded-full pointer-events-none z-0"
          style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.09) 0%, transparent 70%)', filter: 'blur(130px)' }}
        />
        <div
          className="fixed w-[400px] h-[400px] bottom-0 right-[-100px] rounded-full pointer-events-none z-0"
          style={{ background: 'radial-gradient(circle, rgba(123,97,255,0.09) 0%, transparent 70%)', filter: 'blur(130px)' }}
        />

        {/* Two-column layout */}
        <div className="relative z-10 grid lg:grid-cols-2 min-h-screen pt-[81px]">
          {/* Left panel */}
          <div className="hidden lg:flex flex-col justify-center sticky top-[81px] h-[calc(100vh-81px)] overflow-hidden px-14 py-12 bg-bg-2 border-r border-white/[0.07]">
            <div
              className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.06) 0%, transparent 70%)' }}
            />
            <span className="section-label">Orçamento gratuito</span>
            <h1 className="font-display font-extrabold text-[clamp(2rem,3.5vw,2.8rem)] tracking-[-0.03em] leading-[1.1] mb-5">
              Vamos transformar
              <br />
              sua ideia em
              <br />
              <span className="text-accent">realidade.</span>
            </h1>
            <p className="text-muted leading-relaxed max-w-[380px] mb-10 text-sm">
              Preencha o formulário em menos de 3 minutos e receba uma proposta personalizada em até 24 horas.
            </p>

            <div className="flex flex-col gap-4 mb-12">
              {trustItems.map((t) => (
                <div key={t.text} className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-accent/[0.08] border border-accent/15 flex items-center justify-center text-base flex-shrink-0">
                    {t.icon}
                  </div>
                  <span className="text-muted text-sm" dangerouslySetInnerHTML={{ __html: t.text }} />
                </div>
              ))}
            </div>

            {/* Step indicator — controlled via OrcamentoForm via URL/state */}
            <StepList />
          </div>

          {/* Right panel — the form */}
          <div className="px-6 lg:px-14 py-12 overflow-y-auto">
            <OrcamentoForm />
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  )
}

/* ── Static data ─────────────────────────────────────────── */

const trustItems = [
  { icon: '⚡', text: '<strong class="text-text font-medium">Resposta em até 24h</strong> — nos dias úteis' },
  { icon: '🎯', text: '<strong class="text-text font-medium">Proposta personalizada</strong> — sem templates genéricos' },
  { icon: '🔒', text: '<strong class="text-text font-medium">Sem compromisso</strong> — orçamento 100% gratuito' },
  { icon: '💬', text: '<strong class="text-text font-medium">Suporte via WhatsApp</strong> — direto com a equipe' },
]

const stepLabels = [
  'Tipo de projeto',
  'Funcionalidades',
  'Prazo & Orçamento',
  'Seus dados',
  'Revisão & Envio',
]

function StepList() {
  return (
    <div className="flex flex-col">
      {stepLabels.map((label, i) => (
        <div key={label}>
          <div className="flex items-center gap-3.5">
            <div className="w-[30px] h-[30px] rounded-full border-2 border-white/10 flex items-center justify-center font-display text-xs font-bold text-muted flex-shrink-0">
              {i + 1}
            </div>
            <span className="text-sm text-muted">{label}</span>
          </div>
          {i < stepLabels.length - 1 && (
            <div className="w-px h-7 ml-[15px] bg-gradient-to-b from-white/10 to-transparent" />
          )}
        </div>
      ))}
    </div>
  )
}
