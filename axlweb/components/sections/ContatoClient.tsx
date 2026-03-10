'use client'
// src/components/sections/ContatoClient.tsx
import { useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'

type Props = { waNumber: string }

export default function ContatoClient({ waNumber }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null)

  // Scroll reveal
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={sectionRef} className="relative z-10 py-16 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
        {/* Form */}
        <div className="reveal">
          <ContatoForm waNumber={waNumber} />
        </div>

        {/* Map + FAQ */}
        <div className="flex flex-col gap-6 reveal">
          <MapCard />
          <FaqCard />
        </div>
      </div>
    </div>
  )
}

/* ── Contact form ────────────────────────────────────────── */
type FormStatus = 'idle' | 'loading' | 'success' | 'error'

function ContatoForm({ waNumber }: { waNumber: string }) {
  const [nome, setNome] = useState('')
  const [empresa, setEmpresa] = useState('')
  const [email, setEmail] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [assunto, setAssunto] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  function maskPhone(val: string) {
    let v = val.replace(/\D/g, '')
    if (v.length > 11) v = v.slice(0, 11)
    if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`
    else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`
    else if (v.length > 0) v = `(${v}`
    setWhatsapp(v)
  }

  async function handleSubmit() {
    setErrorMsg('')
    if (!nome.trim() || !email.trim() || !assunto || !mensagem.trim()) {
      setErrorMsg('Preencha todos os campos obrigatórios.')
      return
    }
    if (!email.includes('@')) {
      setErrorMsg('E-mail inválido.')
      return
    }
    setStatus('loading')
    try {
      const res = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, empresa, email, whatsapp, assunto, mensagem }),
      })
      if (!res.ok) {
        const d = await res.json()
        setErrorMsg(d.error || 'Erro ao enviar. Tente novamente.')
        setStatus('error')
        return
      }
      setStatus('success')
    } catch {
      setErrorMsg('Erro de conexão. Verifique sua internet.')
      setStatus('error')
    }
  }

  return (
    <div className="card-surface p-8 lg:p-10">
      {status === 'success' ? (
        <FormSuccess onReset={() => setStatus('idle')} waNumber={waNumber} />
      ) : (
        <>
          <h2 className="font-display font-bold text-xl mb-1">Manda uma mensagem</h2>
          <p className="text-muted text-sm mb-7 leading-relaxed">
            Preencha o formulário e respondemos em até 24h úteis. Para urgências, prefira o WhatsApp.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <Field label="Nome" required>
              <input value={nome} onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome" className="input-field" />
            </Field>
            <Field label="Empresa">
              <input value={empresa} onChange={(e) => setEmpresa(e.target.value)}
                placeholder="Nome da empresa" className="input-field" />
            </Field>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <Field label="E-mail" required>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com" className="input-field" />
            </Field>
            <Field label="WhatsApp">
              <input value={whatsapp} onChange={(e) => maskPhone(e.target.value)}
                placeholder="(31) 99999-9999" className="input-field" />
            </Field>
          </div>

          <div className="mb-4">
            <Field label="Assunto" required>
              <select
                value={assunto} onChange={(e) => setAssunto(e.target.value)}
                className="input-field"
              >
                <option value="">Selecione o motivo do contato...</option>
                <option>Quero um orçamento</option>
                <option>Tenho uma dúvida sobre serviços</option>
                <option>Sou cliente e preciso de suporte</option>
                <option>Parceria ou indicação</option>
                <option>Outro assunto</option>
              </select>
            </Field>
          </div>

          <div className="mb-6">
            <Field label="Mensagem" required>
              <textarea
                value={mensagem} onChange={(e) => setMensagem(e.target.value)}
                placeholder="Conte um pouco sobre o que você precisa..."
                rows={5}
                className="input-field resize-none"
              />
            </Field>
          </div>

          {errorMsg && (
            <p className="text-red-400 text-xs mb-4 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
              {errorMsg}
            </p>
          )}

          <button
            onClick={handleSubmit}
            disabled={status === 'loading'}
            className="w-full btn-primary justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {status === 'loading' ? (
              <><Spinner /> Enviando...</>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
                Enviar Mensagem
              </>
            )}
          </button>
        </>
      )}
    </div>
  )
}

function FormSuccess({ onReset, waNumber }: { onReset: () => void; waNumber: string }) {
  return (
    <div className="text-center py-8">
      <div className="w-16 h-16 rounded-full bg-[#28C840]/10 border-2 border-[#28C840]/30 flex items-center justify-center text-3xl mx-auto mb-5">
        ✅
      </div>
      <h3 className="font-display font-bold text-xl mb-2">Mensagem enviada!</h3>
      <p className="text-muted text-sm max-w-xs mx-auto mb-7 leading-relaxed">
        Recebemos sua mensagem e responderemos em até 24 horas úteis.
      </p>
      <div className="flex gap-3 justify-center flex-wrap">
        <a
          href={`https://wa.me/${waNumber}`}
          target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#25D366] text-black font-bold px-5 py-2.5 rounded-lg text-sm hover:-translate-y-0.5 transition-transform"
          style={{ boxShadow: '0 0 14px rgba(37,211,102,0.3)' }}
        >
          💬 WhatsApp
        </a>
        <button onClick={onReset} className="text-accent text-sm hover:underline px-2">
          Enviar outra mensagem
        </button>
      </div>
    </div>
  )
}

/* ── Map card ────────────────────────────────────────────── */
function MapCard() {
  return (
    <div className="card-surface overflow-hidden">
      {/* Map placeholder */}
      <div className="h-52 bg-bg-2 flex flex-col items-center justify-center gap-3 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg,rgba(0,229,255,0.03) 0,rgba(0,229,255,0.03) 1px,transparent 1px,transparent 60px),repeating-linear-gradient(90deg,rgba(0,229,255,0.03) 0,rgba(0,229,255,0.03) 1px,transparent 1px,transparent 60px)',
          }}
        />
        <span className="text-4xl relative z-10 animate-bounce" style={{ animationDuration: '2s' }}>📍</span>
        <span className="text-muted text-sm relative z-10">Belo Horizonte, Minas Gerais</span>
        <a
          href="https://maps.google.com/?q=Belo+Horizonte+MG"
          target="_blank" rel="noopener noreferrer"
          className="relative z-10 text-accent text-xs border border-accent/25 px-3 py-1.5 rounded-md hover:bg-accent/[0.08] transition-colors"
        >
          Abrir no Google Maps →
        </a>
      </div>

      {/* Info rows */}
      <div className="p-6 flex flex-col gap-4">
        {mapRows.map((r) => (
          <div key={r.label} className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent/[0.08] flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
              {r.icon}
            </div>
            <div>
              <div className="text-sm font-semibold">{r.label}</div>
              <div className="text-muted text-xs mt-0.5 leading-relaxed">{r.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── FAQ accordion ───────────────────────────────────────── */
function FaqCard() {
  const [open, setOpen] = useState<number | null>(null)
  const toggle = (i: number) => setOpen((prev) => (prev === i ? null : i))

  return (
    <div className="card-surface overflow-hidden">
      <div className="px-7 py-5 border-b border-white/[0.07]">
        <h3 className="font-display font-bold">Perguntas frequentes</h3>
        <p className="text-muted text-xs mt-1">Dúvidas rápidas antes de entrar em contato</p>
      </div>
      {faqs.map((faq, i) => (
        <div key={faq.q} className="border-b border-white/[0.04] last:border-b-0">
          <button
            onClick={() => toggle(i)}
            className="w-full flex items-center justify-between gap-4 px-7 py-4 text-left hover:bg-white/[0.02] transition-colors"
          >
            <span className={cn('text-sm font-medium transition-colors', open === i ? 'text-accent' : 'text-text')}>
              {faq.q}
            </span>
            <svg
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              width="14" height="14"
              className={cn('flex-shrink-0 text-muted transition-all duration-300', open === i ? 'rotate-180 text-accent' : '')}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          <div
            className={cn(
              'overflow-hidden transition-all duration-350 ease-in-out',
              open === i ? 'max-h-48' : 'max-h-0'
            )}
          >
            <p className="px-7 pb-5 text-muted text-sm leading-relaxed">{faq.a}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ── Shared helpers ──────────────────────────────────────── */
function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-muted tracking-[0.02em]">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      {children}
    </div>
  )
}

function Spinner() {
  return (
    <svg className="animate-spin" viewBox="0 0 24 24" fill="none" width="16" height="16">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  )
}

/* ── Static data ─────────────────────────────────────────── */
const mapRows = [
  { icon: '🏢', label: 'Atendimento remoto', value: 'Atendemos clientes em todo o Brasil' },
  { icon: '📍', label: 'Sede', value: 'Belo Horizonte — MG, Brasil' },
  { icon: '🕐', label: 'Horário', value: 'Seg–Sex, 09h às 18h' },
]

const faqs = [
  {
    q: 'Quanto tempo leva para receber um orçamento?',
    a: 'Respondemos orçamentos em até 24 horas úteis. Para projetos mais complexos, podemos precisar de até 48h para montar uma proposta completa e detalhada.',
  },
  {
    q: 'Vocês atendem fora de Minas Gerais?',
    a: 'Sim! Todo nosso processo é 100% remoto. Atendemos clientes em São Paulo, Rio de Janeiro, Brasília e por todo o Brasil com a mesma qualidade e dedicação.',
  },
  {
    q: 'Qual o valor mínimo de um projeto?',
    a: 'Landing pages simples a partir de R$ 1.500. Sites institucionais completos a partir de R$ 3.500. O valor varia conforme escopo, prazo e funcionalidades do projeto.',
  },
  {
    q: 'Vocês oferecem suporte após a entrega?',
    a: 'Sim. Todos os projetos incluem suporte técnico por 30 dias após a entrega. Também oferecemos planos de manutenção mensal para quem precisa de atualização contínua.',
  },
  {
    q: 'Como funciona o pagamento?',
    a: 'Geralmente trabalhamos com 50% na aprovação do contrato e 50% na entrega. Para projetos maiores, podemos parcelar em até 3x sem juros via PIX, TED ou cartão.',
  },
]
