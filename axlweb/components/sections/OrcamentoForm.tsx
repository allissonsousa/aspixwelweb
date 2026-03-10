'use client'
// src/components/sections/OrcamentoForm.tsx
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { orcamentoSchema, type OrcamentoInput } from '@/lib/validations'
import { cn } from '@/lib/utils'

const TOTAL_STEPS = 5

/* ── Types ───────────────────────────────────────────────── */
type StepProps = { onNext: () => void; onBack: () => void; step: number }

/* ── Root component ──────────────────────────────────────── */
export default function OrcamentoForm() {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  const form = useForm<OrcamentoInput>({
    resolver: zodResolver(orcamentoSchema),
    defaultValues: {
      tipo: '',
      funcionalidades: [],
      prazo: '',
      orcamentoFaixa: '',
      nome: '',
      empresa: '',
      email: '',
      whatsapp: '',
      descricao: '',
      temSite: '',
      origem: '',
    },
    mode: 'onChange',
  })

  const { watch, setValue, getValues } = form

  const nextStep = () => { setStep((s) => Math.min(s + 1, TOTAL_STEPS)); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const prevStep = () => { setStep((s) => Math.max(s - 1, 1)); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  const pct = Math.round((step / TOTAL_STEPS) * 100)

  async function handleSubmit() {
    setLoading(true)
    setServerError('')
    try {
      const res = await fetch('/api/orcamentos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(getValues()),
      })
      if (!res.ok) {
        const d = await res.json()
        setServerError(d.error || 'Erro ao enviar. Tente novamente.')
        setLoading(false)
        return
      }
      setSubmitted(true)
    } catch {
      setServerError('Erro de conexão. Verifique sua internet.')
      setLoading(false)
    }
  }

  if (submitted) return <SuccessScreen nome={getValues('nome')} />

  return (
    <div className="w-full max-w-xl mx-auto lg:mx-0">
      {/* Progress bar */}
      <div className="mb-10">
        <div className="flex justify-between items-center mb-3">
          <span className="text-muted text-sm">Passo {step} de {TOTAL_STEPS}</span>
          <span className="font-display font-bold text-accent text-sm">{pct}%</span>
        </div>
        <div className="h-1 bg-surface rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${pct}%`, background: 'linear-gradient(90deg, #7B61FF, #00E5FF)' }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="relative overflow-hidden">
        {step === 1 && <Step1 form={form} onNext={nextStep} onBack={prevStep} step={step} />}
        {step === 2 && <Step2 form={form} onNext={nextStep} onBack={prevStep} step={step} />}
        {step === 3 && <Step3 form={form} onNext={nextStep} onBack={prevStep} step={step} />}
        {step === 4 && <Step4 form={form} onNext={nextStep} onBack={prevStep} step={step} />}
        {step === 5 && (
          <Step5
            form={form}
            onBack={prevStep}
            onSubmit={handleSubmit}
            loading={loading}
            serverError={serverError}
          />
        )}
      </div>
    </div>
  )
}

/* ── Step 1 — Tipo de projeto ────────────────────────────── */
function Step1({ form, onNext }: any) {
  const tipo = form.watch('tipo')
  return (
    <StepContainer title="Que tipo de projeto você precisa?" sub="Selecione a opção que melhor descreve o que você está buscando.">
      <div className="grid gap-3">
        {tipoOptions.map((o) => (
          <OptionCard
            key={o.value}
            icon={o.icon}
            title={o.title}
            desc={o.desc}
            badge={o.badge}
            selected={tipo === o.value}
            onClick={() => form.setValue('tipo', o.value, { shouldValidate: true })}
          />
        ))}
      </div>
      <StepNav step={1} onNext={onNext} canNext={!!tipo} />
    </StepContainer>
  )
}

/* ── Step 2 — Funcionalidades ────────────────────────────── */
function Step2({ form, onNext, onBack }: any) {
  const funcs: string[] = form.watch('funcionalidades') || []
  const toggle = (val: string) => {
    const next = funcs.includes(val) ? funcs.filter((f) => f !== val) : [...funcs, val]
    form.setValue('funcionalidades', next)
  }
  return (
    <StepContainer title="Quais funcionalidades você precisa?" sub="Pode marcar mais de uma opção.">
      <div className="grid sm:grid-cols-2 gap-3">
        {funcOptions.map((o) => (
          <OptionCard
            key={o.value}
            icon={o.icon}
            title={o.title}
            desc={o.desc}
            multi
            selected={funcs.includes(o.value)}
            onClick={() => toggle(o.value)}
          />
        ))}
      </div>
      <StepNav step={2} onNext={onNext} onBack={onBack} canNext />
    </StepContainer>
  )
}

/* ── Step 3 — Prazo & Orçamento ──────────────────────────── */
function Step3({ form, onNext, onBack }: any) {
  const prazo = form.watch('prazo')
  const orcFaixa = form.watch('orcamentoFaixa')
  return (
    <StepContainer title="Prazo e orçamento estimado" sub="Nos ajude a entender suas expectativas. Valores são referenciais.">
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-widest uppercase text-muted mb-4">Prazo ideal</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {prazoOptions.map((o) => (
            <OptionCard
              key={o.value} icon={o.icon} title={o.title} desc={o.desc}
              selected={prazo === o.value}
              onClick={() => form.setValue('prazo', o.value, { shouldValidate: true })}
            />
          ))}
        </div>
      </div>
      <div>
        <p className="text-xs font-semibold tracking-widest uppercase text-muted mb-4">Investimento previsto</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {orcOptions.map((o) => (
            <button
              key={o.value}
              onClick={() => form.setValue('orcamentoFaixa', o.value, { shouldValidate: true })}
              className={cn(
                'text-left p-4 rounded-xl border-2 transition-all duration-200',
                orcFaixa === o.value
                  ? 'border-accent bg-accent/[0.06]'
                  : 'border-white/[0.07] bg-surface hover:border-white/20 hover:bg-[#1A2230]'
              )}
            >
              <div className="font-display font-bold text-sm mb-1">{o.label}</div>
              <div className="text-muted text-xs">{o.desc}</div>
            </button>
          ))}
          <button
            onClick={() => form.setValue('orcamentoFaixa', 'Ainda não definido', { shouldValidate: true })}
            className={cn(
              'col-span-full text-left p-4 rounded-xl border-2 transition-all duration-200',
              orcFaixa === 'Ainda não definido'
                ? 'border-accent bg-accent/[0.06]'
                : 'border-white/[0.07] bg-surface hover:border-white/20 hover:bg-[#1A2230]'
            )}
          >
            <div className="font-display font-bold text-sm mb-1">Ainda não defini</div>
            <div className="text-muted text-xs">Quero receber uma recomendação baseada no projeto</div>
          </button>
        </div>
      </div>
      <StepNav step={3} onNext={onNext} onBack={onBack} canNext={!!prazo && !!orcFaixa} />
    </StepContainer>
  )
}

/* ── Step 4 — Dados do contato ───────────────────────────── */
function Step4({ form, onNext, onBack }: any) {
  const { register, watch, setValue, formState: { errors } } = form
  const [lgpd, setLgpd] = useState(false)

  const nome = watch('nome')
  const email = watch('email')
  const whatsapp = watch('whatsapp')
  const canNext = !!nome && !!email && !!whatsapp && lgpd

  function maskPhone(val: string) {
    let v = val.replace(/\D/g, '')
    if (v.length > 11) v = v.slice(0, 11)
    if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`
    else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`
    else if (v.length > 0) v = `(${v}`
    setValue('whatsapp', v)
  }

  return (
    <StepContainer title="Quase lá! Seus dados" sub="Para enviarmos a proposta personalizada, precisamos de algumas informações.">
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <Field label="Nome" required error={errors.nome?.message as string}>
          <input {...register('nome')} placeholder="Seu nome completo" className="input-field" />
        </Field>
        <Field label="Empresa">
          <input {...register('empresa')} placeholder="Nome da empresa (opcional)" className="input-field" />
        </Field>
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <Field label="E-mail" required error={errors.email?.message as string}>
          <input {...register('email')} type="email" placeholder="seu@email.com" className="input-field" />
        </Field>
        <Field label="WhatsApp" required error={errors.whatsapp?.message as string}>
          <input
            value={watch('whatsapp')}
            onChange={(e) => maskPhone(e.target.value)}
            placeholder="(31) 99999-9999"
            className="input-field"
          />
        </Field>
      </div>
      <div className="mb-4">
        <Field label="Conte mais sobre o projeto">
          <textarea
            {...register('descricao')}
            placeholder="Descreva sua ideia, público-alvo, referências que você gosta..."
            rows={4}
            className="input-field resize-none"
          />
        </Field>
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <Field label="Você já tem um site?">
          <select {...register('temSite')} className="input-field">
            <option value="">Selecione...</option>
            <option>Não, é o primeiro site</option>
            <option>Sim, quero refazer</option>
            <option>Sim, quero apenas melhorar</option>
          </select>
        </Field>
        <Field label="Como nos encontrou?">
          <select {...register('origem')} className="input-field">
            <option value="">Selecione...</option>
            <option>Google</option>
            <option>Instagram</option>
            <option>Indicação</option>
            <option>LinkedIn</option>
            <option>Outro</option>
          </select>
        </Field>
      </div>

      {/* LGPD */}
      <button
        type="button"
        onClick={() => setLgpd((v) => !v)}
        className="flex items-start gap-3 text-left w-full mb-6 group"
      >
        <div className={cn(
          'w-5 h-5 rounded flex items-center justify-center border-2 flex-shrink-0 mt-0.5 transition-all',
          lgpd ? 'bg-accent border-accent' : 'border-white/20 bg-surface group-hover:border-white/30'
        )}>
          {lgpd && <span className="text-black text-xs font-black">✓</span>}
        </div>
        <span className="text-muted text-sm leading-relaxed">
          Concordo com a{' '}
          <span className="text-accent">Política de Privacidade</span>
          {' '}e autorizo o contato da AspiXeL para envio da proposta.{' '}
          <span className="text-accent">*</span>
        </span>
      </button>

      <StepNav step={4} onNext={onNext} onBack={onBack} canNext={canNext} nextLabel="Revisar" />
    </StepContainer>
  )
}

/* ── Step 5 — Revisão & Envio ────────────────────────────── */
function Step5({ form, onBack, onSubmit, loading, serverError }: any) {
  const v = form.getValues()
  return (
    <StepContainer title="Revise e envie" sub="Confira as informações antes de enviar. Você receberá uma cópia no seu e-mail.">
      <div className="flex flex-col gap-4 mb-6">
        <SummaryCard title="📋 Projeto">
          <SummaryRow k="Tipo" v={v.tipo} />
          <SummaryRow k="Funcionalidades" v={v.funcionalidades?.join(', ') || 'Nenhuma'} />
        </SummaryCard>
        <SummaryCard title="⏱ Expectativas">
          <SummaryRow k="Prazo" v={v.prazo} />
          <SummaryRow k="Orçamento" v={v.orcamentoFaixa} />
        </SummaryCard>
        <SummaryCard title="👤 Contato">
          <SummaryRow k="Nome" v={v.nome} />
          {v.empresa && <SummaryRow k="Empresa" v={v.empresa} />}
          <SummaryRow k="E-mail" v={v.email} />
          <SummaryRow k="WhatsApp" v={v.whatsapp} />
        </SummaryCard>
      </div>

      <div className="bg-accent/[0.05] border border-accent/15 rounded-xl p-4 mb-6 text-sm text-muted leading-relaxed">
        ✅ Ao enviar, você receberá a proposta em{' '}
        <strong className="text-text">até 24 horas úteis</strong> no e-mail informado.
      </div>

      {serverError && (
        <p className="text-red-400 text-sm mb-4 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
          {serverError}
        </p>
      )}

      <div className="flex items-center justify-between pt-5 border-t border-white/[0.07]">
        <BackBtn onClick={onBack} />
        <div className="flex items-center gap-4">
          <span className="text-muted text-sm">5 de 5</span>
          <button
            onClick={onSubmit}
            disabled={loading}
            className="inline-flex items-center gap-2 font-display font-bold text-black px-8 py-3.5 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: 'linear-gradient(135deg, #7B61FF, #00E5FF)', boxShadow: '0 0 24px rgba(123,97,255,0.4)' }}
          >
            {loading ? <><Spinner /> Enviando...</> : <>🚀 Enviar Orçamento</>}
          </button>
        </div>
      </div>
    </StepContainer>
  )
}

/* ── Success screen ──────────────────────────────────────── */
function SuccessScreen({ nome }: { nome: string }) {
  return (
    <div className="text-center py-16 px-4">
      <div className="w-20 h-20 rounded-full bg-accent-4/10 border-2 border-accent-4/30 flex items-center justify-center text-4xl mx-auto mb-7">
        🎉
      </div>
      <h2 className="font-display text-3xl font-extrabold tracking-tight mb-3">
        Orçamento enviado!
      </h2>
      <p className="text-muted max-w-sm mx-auto mb-8 leading-relaxed">
        {nome ? `Obrigado, ${nome.split(' ')[0]}! ` : ''}
        Recebemos sua solicitação. Nossa equipe vai analisar tudo e enviar uma proposta personalizada em até{' '}
        <strong className="text-text">24 horas úteis.</strong>
      </p>
      <div className="flex gap-3 justify-center flex-wrap">
        <a
          href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=Oi!%20Acabei%20de%20enviar%20um%20orçamento%20pelo%20site.`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#25D366] text-black font-bold px-6 py-3 rounded-lg text-sm transition-all hover:-translate-y-0.5"
          style={{ boxShadow: '0 0 16px rgba(37,211,102,0.3)' }}
        >
          💬 Falar no WhatsApp
        </a>
        <a href="/" className="btn-secondary text-sm">← Voltar ao início</a>
      </div>
    </div>
  )
}

/* ── Shared UI components ────────────────────────────────── */

function StepContainer({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="animate-[stepIn_0.35s_ease_both]"
      style={{ animation: 'stepIn 0.35s ease both' }}>
      <style>{`@keyframes stepIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:translateX(0)}}`}</style>
      <h2 className="font-display text-xl font-extrabold tracking-tight mb-2">{title}</h2>
      <p className="text-muted text-sm mb-7 leading-relaxed">{sub}</p>
      {children}
    </div>
  )
}

function OptionCard({
  icon, title, desc, badge, selected, onClick, multi = false,
}: {
  icon: string; title: string; desc: string; badge?: string
  selected: boolean; onClick: () => void; multi?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex items-start gap-3.5 p-5 rounded-xl border-2 text-left w-full transition-all duration-200',
        selected
          ? 'border-accent bg-accent/[0.06]'
          : 'border-white/[0.07] bg-surface hover:border-white/20 hover:bg-[#1A2230]'
      )}
    >
      <div className={cn(
        'flex-shrink-0 mt-0.5 transition-all duration-200',
        multi ? 'w-5 h-5 rounded border-2 flex items-center justify-center' : 'w-5 h-5 rounded-full border-2 flex items-center justify-center',
        selected ? 'border-accent bg-accent' : 'border-white/20 bg-transparent'
      )}>
        {selected && <span className="text-black text-[10px] font-black leading-none">✓</span>}
      </div>
      <span className="text-lg flex-shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <div className="font-display font-bold text-sm mb-0.5">{title}</div>
        <div className="text-muted text-xs leading-relaxed">{desc}</div>
        {badge && (
          <span className="inline-block mt-2 text-[0.65rem] font-bold tracking-[0.05em] text-accent bg-accent/10 px-2 py-0.5 rounded">
            {badge}
          </span>
        )}
      </div>
    </button>
  )
}

function Field({ label, required, error, children }: {
  label: string; required?: boolean; error?: string; children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-muted tracking-[0.02em]">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      {children}
      {error && <p className="text-red-400 text-xs">{error}</p>}
    </div>
  )
}

function SummaryCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card-surface p-5">
      <h4 className="text-[0.7rem] font-bold tracking-[0.1em] uppercase text-accent mb-3">{title}</h4>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  )
}

function SummaryRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between items-start gap-4">
      <span className="text-muted text-sm flex-shrink-0">{k}</span>
      <span className="text-sm font-medium text-right max-w-[60%]">{v || '—'}</span>
    </div>
  )
}

function StepNav({
  step, onNext, onBack, canNext, nextLabel = 'Próximo',
}: {
  step: number; onNext: () => void; onBack?: () => void; canNext: boolean; nextLabel?: string
}) {
  return (
    <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/[0.07]">
      <div>{step > 1 && onBack && <BackBtn onClick={onBack} />}</div>
      <div className="flex items-center gap-4">
        <span className="text-muted text-sm">{step} de {TOTAL_STEPS}</span>
        <button
          onClick={onNext}
          disabled={!canNext}
          className="inline-flex items-center gap-2 bg-accent text-black font-display font-bold px-7 py-3 rounded-lg text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,229,255,0.5)]"
          style={{ boxShadow: canNext ? '0 0 20px rgba(0,229,255,0.3)' : 'none' }}
        >
          {nextLabel}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="15" height="15">
            <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </div>
  )
}

function BackBtn({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 text-muted text-sm border border-white/[0.07] px-5 py-2.5 rounded-lg hover:border-white/20 hover:text-text transition-all"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="14" height="14">
        <path d="M11 17l-5-5m0 0l5-5m-5 5h12" />
      </svg>
      Voltar
    </button>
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

/* ── Static option data ──────────────────────────────────── */

const tipoOptions = [
  { value: 'Site Institucional',  icon: '🌐', title: 'Site Institucional',  desc: 'Presença digital profissional para sua empresa',        badge: 'MAIS PEDIDO' },
  { value: 'E-commerce',         icon: '🛒', title: 'E-commerce',          desc: 'Loja virtual completa com pagamentos integrados',       badge: undefined },
  { value: 'Sistema sob Medida', icon: '⚙️', title: 'Sistema sob Medida',  desc: 'Automação de processos internos e gestão',             badge: undefined },
  { value: 'Landing Page',       icon: '🚀', title: 'Landing Page',        desc: 'Página de alta conversão para campanhas',              badge: 'ROI RÁPIDO' },
  { value: 'Redesign',           icon: '🎨', title: 'Redesign',            desc: 'Modernizar um site ou sistema já existente',           badge: undefined },
  { value: 'Outro',              icon: '💡', title: 'Outro',               desc: 'Tenho uma ideia diferente para compartilhar',          badge: undefined },
]

const funcOptions = [
  { value: 'Blog / CMS',              icon: '📝', title: 'Blog / CMS',              desc: 'Gerenciar conteúdo sem depender de dev' },
  { value: 'Pagamentos Online',       icon: '💳', title: 'Pagamentos Online',       desc: 'Integração com cartão, PIX, boleto' },
  { value: 'Integração WhatsApp',     icon: '💬', title: 'Integração WhatsApp',     desc: 'Botão e chatbot para atendimento' },
  { value: 'SEO Avançado',            icon: '🔍', title: 'SEO Avançado',            desc: 'Aparecer bem no Google desde o início' },
  { value: 'Painel Administrativo',   icon: '🖥️', title: 'Painel Administrativo',   desc: 'Gerenciar leads, pedidos ou conteúdo' },
  { value: 'Multi-idiomas',           icon: '🌍', title: 'Multi-idiomas',           desc: 'Site em mais de uma língua' },
  { value: 'E-mail Marketing',        icon: '📧', title: 'E-mail Marketing',        desc: 'Captura de leads e envio de campanhas' },
  { value: 'Analytics & Relatórios',  icon: '📊', title: 'Analytics & Relatórios',  desc: 'Dados de acesso, conversão e vendas' },
]

const prazoOptions = [
  { value: 'Urgente (até 2 semanas)', icon: '⚡', title: 'Urgente',    desc: 'Preciso em até 2 semanas' },
  { value: 'Normal (1 mês)',          icon: '📅', title: 'Normal',     desc: 'Em torno de 1 mês' },
  { value: 'Flexível (1-3 meses)',    icon: '🗓️', title: 'Flexível',   desc: 'Entre 1 e 3 meses' },
  { value: 'Ainda planejando',        icon: '🤔', title: 'Planejando', desc: 'Sem data definida por enquanto' },
]

const orcOptions = [
  { value: 'Até R$ 3.000',          label: 'Até R$ 3.000',          desc: 'Landing pages e sites simples' },
  { value: 'R$ 3.000 – R$ 8.000',   label: 'R$ 3.000 – R$ 8.000',  desc: 'Sites institucionais completos' },
  { value: 'R$ 8.000 – R$ 20.000',  label: 'R$ 8.000 – R$ 20.000', desc: 'E-commerces e sistemas' },
  { value: 'Acima de R$ 20.000',    label: 'Acima de R$ 20.000',    desc: 'Projetos complexos sob medida' },
]
