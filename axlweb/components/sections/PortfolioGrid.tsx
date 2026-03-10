'use client'
// src/components/sections/PortfolioGrid.tsx
import { useState, useEffect, useRef, useCallback } from 'react'
import type { Project } from '@/app/portfolio/page'
import { cn } from '@/lib/utils'

type Cat = 'all' | 'site' | 'ecommerce' | 'sistema' | 'landing'
type View = 'grid' | 'list'

const catLabels: Record<string, string> = {
  all: 'Todos', site: 'Sites', ecommerce: 'E-commerce', sistema: 'Sistemas', landing: 'Landing Pages',
}

const catColors: Record<string, string> = {
  site: '#00E5FF', ecommerce: '#FF6B35', sistema: '#7B61FF', landing: '#28C840',
}

export default function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [cat, setCat] = useState<Cat>('all')
  const [view, setView] = useState<View>('grid')
  const [selected, setSelected] = useState<Project | null>(null)
  const [mounted, setMounted] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => { setMounted(true) }, [])

  // Scroll reveal
  useEffect(() => {
    if (!mounted) return
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.06 }
    )
    gridRef.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [mounted, cat])

  // Keyboard close modal
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelected(null) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // Lock scroll when modal open
  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selected])

  const filtered = cat === 'all' ? projects : projects.filter((p) => p.cat === cat)

  return (
    <>
      {/* ── Sticky filter bar ──────────────────────────── */}
      <div className="sticky top-[81px] z-40 bg-bg/90 backdrop-blur-xl border-b border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
          {/* Category tabs */}
          <div className="flex gap-2 flex-wrap">
            {(Object.keys(catLabels) as Cat[]).map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={cn(
                  'px-4 py-2 rounded-full text-[0.8rem] font-semibold border transition-all duration-200',
                  cat === c
                    ? 'bg-accent text-black border-accent shadow-[0_0_16px_rgba(0,229,255,0.3)]'
                    : 'bg-transparent text-muted border-white/[0.07] hover:border-white/20 hover:text-text'
                )}
              >
                {catLabels[c]}
              </button>
            ))}
          </div>

          {/* Right side: count + view toggle */}
          <div className="flex items-center gap-3">
            <span className="text-muted text-xs">
              {filtered.length} projeto{filtered.length !== 1 ? 's' : ''}
            </span>
            <div className="flex gap-1 border border-white/[0.07] rounded-lg overflow-hidden">
              {(['grid', 'list'] as View[]).map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={cn(
                    'px-3 py-2 transition-all duration-200',
                    view === v ? 'bg-accent/10 text-accent' : 'text-muted hover:text-text'
                  )}
                  title={v === 'grid' ? 'Grade' : 'Lista'}
                >
                  {v === 'grid' ? <GridIcon /> : <ListIcon />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Grid ──────────────────────────────────────── */}
      <section className="relative z-10 py-10 px-6">
        <div className="max-w-7xl mx-auto" ref={gridRef}>
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-muted">
              <div className="text-4xl mb-3">🔍</div>
              <p>Nenhum projeto nessa categoria ainda.</p>
            </div>
          ) : (
            <div
              className={cn(
                'transition-all duration-300',
                view === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
                  : 'flex flex-col gap-4'
              )}
            >
              {filtered.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  view={view}
                  featured={cat === 'all' && project.featured}
                  delay={i * 60}
                  onClick={() => setSelected(project)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Modal ─────────────────────────────────────── */}
      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </>
  )
}

/* ── Project card ────────────────────────────────────────── */
function ProjectCard({
  project: p, view, featured, delay, onClick,
}: {
  project: Project; view: View; featured?: boolean; delay: number; onClick: () => void
}) {
  const isList = view === 'list'

  return (
    <div
      className={cn(
        'reveal group card-surface overflow-hidden cursor-pointer transition-all duration-300',
        'hover:border-white/[0.14] hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]',
        isList ? 'flex flex-row' : 'flex flex-col',
        featured && !isList ? 'sm:col-span-2' : ''
      )}
      style={{ transitionDelay: `${delay}ms` }}
      onClick={onClick}
    >
      {/* Visual */}
      <div
        className={cn(
          'relative flex items-center justify-center overflow-hidden flex-shrink-0',
          isList ? 'w-52 h-auto' : featured ? 'h-64' : 'h-48'
        )}
        style={{ background: p.gradient }}
      >
        {/* Mock browser */}
        <div className="w-[72%] max-w-[240px] rounded-lg overflow-hidden border border-white/10 shadow-xl transition-transform duration-300 group-hover:scale-[1.04] group-hover:-translate-y-1">
          <div className="h-5 flex items-center gap-1.5 px-2.5 bg-white/[0.04] border-b border-white/[0.06]">
            <span className="w-2 h-2 rounded-full bg-[#FF5F57]" />
            <span className="w-2 h-2 rounded-full bg-[#FEBC2E]" />
            <span className="w-2 h-2 rounded-full bg-[#28C840]" />
          </div>
          <div className="p-2 flex flex-col gap-1.5 bg-white/[0.03]">
            <div className="h-4 rounded-sm" style={{ background: `${p.accentColor}25` }} />
            <div className="flex gap-1">
              <div className="h-2 flex-1 rounded-sm bg-white/[0.04]" />
              <div className="h-2 w-[40%] rounded-sm bg-white/[0.04]" />
            </div>
            <div className="h-2 w-[80%] rounded-sm bg-white/[0.04]" />
            <div className="h-3 w-[45%] rounded-sm mt-0.5" style={{ background: `${p.accentColor}20` }} />
          </div>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-bg/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="text-xs font-semibold text-white bg-white/10 border border-white/20 px-4 py-2 rounded-full">
            Ver detalhes →
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        {/* Tags */}
        <div className="flex gap-2 flex-wrap mb-3">
          <span
            className="text-[0.65rem] font-bold tracking-[0.05em] px-2 py-0.5 rounded"
            style={{ background: `${catColors[p.cat]}15`, color: catColors[p.cat] }}
          >
            {catLabels[p.cat]}
          </span>
          {p.featured && (
            <span className="text-[0.65rem] font-bold tracking-[0.05em] px-2 py-0.5 rounded bg-yellow-500/10 text-yellow-400">
              ⭐ Destaque
            </span>
          )}
        </div>

        <h3 className="font-display font-bold text-base mb-1.5">{p.title}</h3>
        <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-2 flex-1">{p.desc}</p>

        <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.06]">
          <div className="flex items-center gap-1.5 text-xs text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-4" />
            {p.sector} · {p.location.split('/')[0].trim()}
          </div>
          <div className="text-right">
            <div className="font-display font-extrabold text-sm" style={{ color: p.accentColor }}>
              {p.result}
            </div>
            <div className="text-muted text-[0.65rem]">{p.resultDetail}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Project modal ───────────────────────────────────────── */
function ProjectModal({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        ref={ref}
        className="bg-surface border border-white/[0.07] rounded-2xl w-full max-w-[720px] max-h-[90vh] overflow-y-auto"
        style={{ animation: 'modalIn 0.3s ease both' }}
      >
        <style>{`@keyframes modalIn{from{opacity:0;transform:scale(0.96) translateY(16px)}to{opacity:1;transform:scale(1) translateY(0)}}`}</style>

        {/* Visual header */}
        <div
          className="h-56 flex items-center justify-center relative overflow-hidden rounded-t-2xl"
          style={{ background: p.gradient }}
        >
          <div className="w-64 rounded-xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="h-6 flex items-center gap-2 px-3 bg-white/[0.04] border-b border-white/[0.06]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
            </div>
            <div className="p-3 flex flex-col gap-2 bg-white/[0.03]">
              <div className="h-5 rounded" style={{ background: `${p.accentColor}25` }} />
              <div className="flex gap-1.5"><div className="h-2.5 flex-1 rounded bg-white/[0.05]" /><div className="h-2.5 w-1/3 rounded bg-white/[0.05]" /></div>
              <div className="h-2.5 w-4/5 rounded bg-white/[0.05]" />
              <div className="h-4 w-2/5 rounded mt-1" style={{ background: `${p.accentColor}20` }} />
            </div>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 border border-white/10 flex items-center justify-center text-muted hover:text-text transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Tags */}
          <div className="flex gap-2 mb-4 flex-wrap">
            <span
              className="text-[0.65rem] font-bold tracking-[0.05em] px-2.5 py-1 rounded"
              style={{ background: `${catColors[p.cat]}15`, color: catColors[p.cat] }}
            >
              {catLabels[p.cat]}
            </span>
            {p.featured && (
              <span className="text-[0.65rem] font-bold tracking-[0.05em] px-2.5 py-1 rounded bg-yellow-500/10 text-yellow-400">
                ⭐ Destaque
              </span>
            )}
          </div>

          <h2 className="font-display font-extrabold text-2xl tracking-tight mb-2">{p.title}</h2>
          <p className="text-muted text-sm leading-relaxed mb-7">{p.longDesc}</p>

          {/* Info grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-7">
            {[
              { label: 'Cliente', value: p.client },
              { label: 'Setor', value: p.sector },
              { label: 'Localização', value: p.location },
              { label: 'Entrega', value: p.delivery },
            ].map((row) => (
              <div key={row.label}>
                <div className="text-[0.65rem] font-semibold tracking-[0.08em] uppercase text-muted mb-1">{row.label}</div>
                <div className="text-sm font-medium">{row.value}</div>
              </div>
            ))}
          </div>

          {/* Result highlight */}
          <div
            className="flex items-center gap-3 rounded-xl p-4 mb-7 border"
            style={{ background: `${p.accentColor}08`, borderColor: `${p.accentColor}25` }}
          >
            <div>
              <div className="text-[0.65rem] font-semibold tracking-[0.08em] uppercase mb-0.5" style={{ color: p.accentColor }}>
                Resultado principal
              </div>
              <div className="font-display font-extrabold text-xl" style={{ color: p.accentColor }}>
                {p.result} <span className="text-sm font-normal text-muted">{p.resultDetail}</span>
              </div>
            </div>
          </div>

          {/* Techs */}
          <div className="mb-8">
            <div className="text-[0.65rem] font-semibold tracking-[0.08em] uppercase text-muted mb-3">Stack utilizada</div>
            <div className="flex flex-wrap gap-2">
              {p.techs.map((t) => (
                <span key={t} className="text-xs font-medium bg-white/[0.04] border border-white/[0.07] px-3 py-1.5 rounded-md text-muted">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-6 border-t border-white/[0.07] flex-wrap">
            <a
              href="/orcamento"
              className="btn-primary text-sm"
            >
              Quero um projeto assim
            </a>
            <a href="/contato" className="btn-secondary text-sm">
              Falar com a equipe
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Icon components ─────────────────────────────────────── */
function GridIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14">
      <rect x="1" y="1" width="6" height="6" rx="1" />
      <rect x="9" y="1" width="6" height="6" rx="1" />
      <rect x="1" y="9" width="6" height="6" rx="1" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
    </svg>
  )
}

function ListIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14">
      <rect x="1" y="2" width="14" height="3" rx="1" />
      <rect x="1" y="7" width="14" height="3" rx="1" />
      <rect x="1" y="12" width="14" height="3" rx="1" />
    </svg>
  )
}
