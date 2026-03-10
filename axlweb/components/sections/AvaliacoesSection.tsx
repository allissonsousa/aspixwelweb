'use client'
// src/components/sections/AvaliacoesSection.tsx
import { useState, useRef, useEffect } from 'react'

type Avaliacao = {
  id: string
  nome: string | null
  empresa: string | null
  nota: number
  comentario: string
}

type Props = {
  avaliacoes: Avaliacao[]
  media: string
}

export default function AvaliacoesSection({ avaliacoes: initial, media }: Props) {
  const [list, setList] = useState<Avaliacao[]>(initial)
  const [nota, setNota] = useState(10)
  const [nome, setNome] = useState('')
  const [empresa, setEmpresa] = useState('')
  const [comentario, setComentario] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error' | 'ratelimit'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const formRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Avaliação atual (média calculada com novo item)
  const mediaAtual =
    list.length > 0
      ? (list.reduce((s, a) => s + a.nota, 0) / list.length).toFixed(1)
      : media

  async function handleSubmit() {
    if (comentario.trim().length < 20) {
      setErrorMsg('O comentário precisa ter pelo menos 20 caracteres.')
      return
    }
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/avaliacoes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nota,
          nome: nome.trim() || undefined,
          empresa: empresa.trim() || undefined,
          comentario: comentario.trim(),
        }),
      })

      const data = await res.json()

      if (res.status === 429) {
        setStatus('ratelimit')
        return
      }
      if (!res.ok) {
        setErrorMsg(data.error || 'Erro ao enviar. Tente novamente.')
        setStatus('error')
        return
      }

      // Optimistic update — adiciona no topo
      setList((prev) => [
        {
          id: data.avaliacao.id,
          nome: nome.trim() || null,
          empresa: empresa.trim() || null,
          nota,
          comentario: comentario.trim(),
        },
        ...prev,
      ])

      setStatus('success')
      setNome('')
      setEmpresa('')
      setComentario('')
      setNota(10)
    } catch {
      setErrorMsg('Erro de conexão. Verifique sua internet e tente novamente.')
      setStatus('error')
    }
  }

  return (
    <section ref={sectionRef} className="relative z-10 py-24 px-6" id="avaliacoes">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex items-end justify-between mb-12 flex-wrap gap-6 reveal">
          <div>
            <span className="section-label">Avaliações</span>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight leading-[1.1]">
              O que nossos clientes dizem
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-display text-5xl font-extrabold text-accent">{mediaAtual}</span>
            <div>
              <div className="text-yellow-400 text-lg">★★★★★</div>
              <div className="text-muted text-xs mt-0.5">média de avaliações</div>
            </div>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-5 mb-10 reveal">
          {list.slice(0, 3).map((a) => (
            <AvaliacaoCard key={a.id} avaliacao={a} />
          ))}
          {list.length === 0 && (
            <p className="col-span-3 text-muted text-center py-8 text-sm">
              Seja o primeiro a avaliar!
            </p>
          )}
        </div>

        {/* Form */}
        <div
          ref={formRef}
          className="bg-surface border border-white/[0.07] rounded-2xl p-9 reveal"
        >
          {status === 'success' ? (
            <SuccessMessage onReset={() => setStatus('idle')} />
          ) : status === 'ratelimit' ? (
            <RateLimitMessage onReset={() => setStatus('idle')} />
          ) : (
            <>
              <h3 className="font-display text-xl font-bold mb-1">Deixe sua avaliação</h3>
              <p className="text-muted text-sm mb-7">
                Sem necessidade de cadastro. Sua opinião ajuda outros clientes.
              </p>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                {/* Nome */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-muted tracking-wide">Seu nome (opcional)</label>
                  <input
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Como prefere ser chamado?"
                    className="input-field"
                  />
                </div>

                {/* Nota */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium text-muted tracking-wide">
                    Nota: <span className="text-accent font-bold">{nota}/10</span>
                  </label>
                  <NotaSelector value={nota} onChange={setNota} />
                </div>
              </div>

              {/* Empresa */}
              <div className="mb-4">
                <label className="text-xs font-medium text-muted tracking-wide block mb-2">Empresa (opcional)</label>
                <input
                  value={empresa}
                  onChange={(e) => setEmpresa(e.target.value)}
                  placeholder="Nome da sua empresa"
                  className="input-field"
                />
              </div>

              {/* Comentário */}
              <div className="mb-5">
                <label className="text-xs font-medium text-muted tracking-wide block mb-2">
                  Comentário <span className="text-accent">*</span>
                  <span className={`ml-2 ${comentario.length >= 20 ? 'text-accent-4' : 'text-muted'}`}>
                    ({comentario.length}/20 mín.)
                  </span>
                </label>
                <textarea
                  value={comentario}
                  onChange={(e) => { setComentario(e.target.value); if (errorMsg) setErrorMsg('') }}
                  placeholder="Conta sua experiência com a AspiXeL..."
                  rows={4}
                  className="input-field resize-none"
                />
                {errorMsg && <p className="text-red-400 text-xs mt-2">{errorMsg}</p>}
              </div>

              <button
                onClick={handleSubmit}
                disabled={status === 'loading' || comentario.length < 20}
                className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
                style={status !== 'loading' && comentario.length >= 20
                  ? { boxShadow: '0 0 24px rgba(0,229,255,0.3)' }
                  : {}}
              >
                {status === 'loading' ? (
                  <>
                    <Spinner /> Enviando...
                  </>
                ) : (
                  'Enviar Avaliação'
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

/* ── Sub-components ─────────────────────────────────────── */

function AvaliacaoCard({ avaliacao: a }: { avaliacao: Avaliacao }) {
  const stars = Math.round((a.nota / 10) * 5)
  const initial = (a.nome || 'A').charAt(0).toUpperCase()

  return (
    <div className="card-surface p-7 hover:border-accent/20 hover:-translate-y-1 transition-all duration-200 cursor-default">
      <div className="text-yellow-400 text-sm mb-3">
        {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
        <span className="text-muted text-xs ml-2">{a.nota}/10</span>
      </div>
      <p className="text-muted text-sm leading-relaxed italic mb-5 line-clamp-4">
        "{a.comentario}"
      </p>
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-sm text-white flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #7B61FF, #00E5FF)' }}
        >
          {initial}
        </div>
        <div>
          <div className="font-semibold text-sm">{a.nome || 'Anônimo'}</div>
          {a.empresa && <div className="text-muted text-xs">{a.empresa}</div>}
        </div>
      </div>
    </div>
  )
}

function NotaSelector({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="flex gap-1 flex-wrap">
      {Array.from({ length: 11 }, (_, i) => i).map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          className={`w-8 h-8 rounded-md text-xs font-bold transition-all duration-150 border ${
            n === value
              ? 'bg-accent text-black border-accent scale-110'
              : n < value
              ? 'bg-accent/20 text-accent border-accent/30'
              : 'bg-surface border-white/10 text-muted hover:border-white/20'
          }`}
        >
          {n}
        </button>
      ))}
    </div>
  )
}

function SuccessMessage({ onReset }: { onReset: () => void }) {
  return (
    <div className="text-center py-6">
      <div className="w-14 h-14 rounded-full bg-accent-4/10 border border-accent-4/30 flex items-center justify-center text-2xl mx-auto mb-4">
        🎉
      </div>
      <h3 className="font-display text-xl font-bold mb-2">Avaliação enviada!</h3>
      <p className="text-muted text-sm mb-5">
        Obrigado pelo seu feedback. Ele aparecerá em breve para outros visitantes.
      </p>
      <button onClick={onReset} className="text-accent text-sm hover:underline">
        Enviar outra avaliação
      </button>
    </div>
  )
}

function RateLimitMessage({ onReset }: { onReset: () => void }) {
  return (
    <div className="text-center py-6">
      <div className="text-3xl mb-4">⏳</div>
      <h3 className="font-display text-xl font-bold mb-2">Já recebemos sua avaliação!</h3>
      <p className="text-muted text-sm mb-5">
        Você já enviou uma avaliação recentemente. Aguarde 24 horas para enviar outra.
      </p>
      <button onClick={onReset} className="text-accent text-sm hover:underline">
        Voltar
      </button>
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
