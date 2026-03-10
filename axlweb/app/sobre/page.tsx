// src/app/sobre/page.tsx
import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import SobreClient from '@/components/sections/SobreClient'

export const metadata: Metadata = {
  title: 'Sobre',
  description:
    'Conheça a AspiXeL — quem somos, nossa história, equipe e os valores que guiam cada projeto que entregamos.',
}

export default function SobrePage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        {/* Orbs */}
        <div
          className="fixed w-[550px] h-[550px] top-[-80px] right-[-120px] rounded-full pointer-events-none z-0"
          style={{ background: 'radial-gradient(circle, rgba(123,97,255,0.1) 0%, transparent 70%)', filter: 'blur(130px)' }}
        />
        <div
          className="fixed w-[400px] h-[400px] bottom-[-60px] left-[-80px] rounded-full pointer-events-none z-0"
          style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.08) 0%, transparent 70%)', filter: 'blur(130px)' }}
        />

        {/* ── HERO ─────────────────────────────────────────── */}
        <section className="relative z-10 pt-44 pb-20 px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label">Nossa história</span>
              <h1 className="font-display font-extrabold text-[clamp(2.4rem,5vw,4rem)] tracking-[-0.03em] leading-[1.05] mb-6">
                Código com
                <br />
                propósito.
                <br />
                <span className="text-accent">Resultado real.</span>
              </h1>
              <p className="text-muted leading-[1.8] max-w-md mb-6">
                A AspiXeL nasceu da inconformidade com agências que entregavam sites bonitos mas que não convertiam. Desde 2021, construímos presença digital que realmente trabalha pelo negócio do cliente.
              </p>
              <blockquote className="border-l-2 border-accent pl-5 italic text-muted text-sm leading-relaxed max-w-sm">
                "Não entregamos páginas — entregamos ferramentas de crescimento."
              </blockquote>
            </div>

            {/* Code window visual */}
            <div className="hidden lg:block">
              <CodeWindow />
            </div>
          </div>
        </section>

        {/* ── TIMELINE ─────────────────────────────────────── */}
        <section className="relative z-10 py-20 px-6 border-t border-white/[0.07]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="section-label">Linha do tempo</span>
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold tracking-tight">
                De ideia a referência em 4 anos
              </h2>
            </div>
            <Timeline />
          </div>
        </section>

        {/* ── VALORES ──────────────────────────────────────── */}
        <section className="relative z-10 py-20 px-6 border-t border-white/[0.07] bg-bg-2">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <span className="section-label">O que nos guia</span>
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold tracking-tight">
                Nossos valores
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-[2px] bg-white/[0.07]">
              {valores.map((v, i) => (
                <div
                  key={v.title}
                  className="bg-bg-2 p-9 group hover:bg-[#141A22] transition-all duration-300 relative overflow-hidden"
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                    style={{ background: valorColors[i % valorColors.length] }}
                  />
                  <div className="text-3xl mb-5">{v.icon}</div>
                  <h3 className="font-display font-bold text-base mb-3">{v.title}</h3>
                  <p className="text-muted text-sm leading-[1.7]">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── EQUIPE ───────────────────────────────────────── */}
        <section className="relative z-10 py-20 px-6 border-t border-white/[0.07]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <span className="section-label">Quem faz acontecer</span>
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold tracking-tight">
                Nossa equipe
              </h2>
              <p className="text-muted mt-3 max-w-md mx-auto text-sm">
                Especialistas que combinam visão de negócio com excelência técnica.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {team.map((member) => (
                <TeamCard key={member.name} member={member} />
              ))}
            </div>
          </div>
        </section>

        {/* ── MISSÃO / VISÃO / PROPOSTA ─────────────────────── */}
        <section className="relative z-10 py-16 px-6 border-t border-white/[0.07] bg-bg-2">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.07]">
            {mvp.map((item) => (
              <div key={item.title} className="px-8 py-6">
                <div className="text-[0.7rem] font-bold tracking-[0.12em] uppercase mb-3" style={{ color: item.color }}>
                  {item.label}
                </div>
                <h3 className="font-display font-bold text-base mb-2">{item.title}</h3>
                <p className="text-muted text-sm leading-[1.7]">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────── */}
        <section className="relative z-10 py-24 text-center px-6 border-t border-white/[0.07] overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 700px 350px at 50% 50%, rgba(0,229,255,0.05), transparent)' }}
          />
          <span className="section-label">Próximo passo</span>
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold tracking-tight max-w-lg mx-auto mb-4">
            Pronto para ser nosso próximo case de sucesso?
          </h2>
          <p className="text-muted max-w-sm mx-auto mb-9 text-sm">
            Orçamento gratuito, sem compromisso. Respondemos em até 24 horas.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/orcamento" className="btn-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
                <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              Solicitar Orçamento
            </a>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
              target="_blank" rel="noopener noreferrer"
              className="btn-secondary"
            >
              💬 WhatsApp
            </a>
          </div>
        </section>

        {/* Client component — handles scroll reveal */}
        <SobreClient />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  )
}

/* ── Code window visual ──────────────────────────────────── */
function CodeWindow() {
  const lines = [
    { indent: 0, tokens: [{ t: 'const ', c: '#7B61FF' }, { t: 'aspixel', c: '#00E5FF' }, { t: ' = {', c: '#F0F4F8' }] },
    { indent: 1, tokens: [{ t: 'fundação', c: '#7A8899' }, { t: ': ', c: '#F0F4F8' }, { t: "'2021'", c: '#FF6B35' }, { t: ',', c: '#7A8899' }] },
    { indent: 1, tokens: [{ t: 'projetos', c: '#7A8899' }, { t: ': ', c: '#F0F4F8' }, { t: '50', c: '#00E5FF' }, { t: ',', c: '#7A8899' }] },
    { indent: 1, tokens: [{ t: 'satisfação', c: '#7A8899' }, { t: ': ', c: '#F0F4F8' }, { t: "'98%'", c: '#28C840' }, { t: ',', c: '#7A8899' }] },
    { indent: 1, tokens: [{ t: 'stack', c: '#7A8899' }, { t: ': [', c: '#F0F4F8' }] },
    { indent: 2, tokens: [{ t: "'Next.js'", c: '#FF6B35' }, { t: ', ', c: '#7A8899' }, { t: "'TypeScript'", c: '#FF6B35' }, { t: ',', c: '#7A8899' }] },
    { indent: 2, tokens: [{ t: "'PostgreSQL'", c: '#FF6B35' }, { t: ', ', c: '#7A8899' }, { t: "'Prisma'", c: '#FF6B35' }] },
    { indent: 1, tokens: [{ t: '],', c: '#F0F4F8' }] },
    { indent: 1, tokens: [{ t: 'deliver', c: '#7A8899' }, { t: ': () => ', c: '#F0F4F8' }, { t: 'resultado', c: '#00E5FF' }, { t: '()', c: '#F0F4F8' }] },
    { indent: 0, tokens: [{ t: '}', c: '#F0F4F8' }] },
  ]

  return (
    <div
      className="rounded-xl border border-white/[0.08] overflow-hidden"
      style={{ background: 'rgba(14,19,24,0.9)', boxShadow: '0 24px 80px rgba(0,0,0,0.5)' }}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.07]">
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
        <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 text-muted text-xs font-mono">aspixel.ts</span>
      </div>
      {/* Code */}
      <div className="p-6 font-mono text-[0.82rem] leading-[1.9]">
        {lines.map((line, i) => (
          <div key={i} style={{ paddingLeft: line.indent * 20 }}>
            {line.tokens.map((tok, j) => (
              <span key={j} style={{ color: tok.c }}>{tok.t}</span>
            ))}
          </div>
        ))}
        <div className="mt-1 text-muted text-[0.72rem] flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#28C840] inline-block" />
          compilado com sucesso
        </div>
      </div>
    </div>
  )
}

/* ── Timeline ────────────────────────────────────────────── */
function Timeline() {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[calc(50%-1px)] top-0 bottom-0 w-px bg-gradient-to-b from-accent/30 via-accent-2/20 to-transparent hidden md:block" />

      <div className="flex flex-col gap-10">
        {timeline.map((item, i) => {
          const isLeft = i % 2 === 0
          return (
            <div key={item.year} className={`grid md:grid-cols-2 gap-6 md:gap-16 items-center ${isLeft ? '' : 'md:[&>*:first-child]:order-last'}`}>
              <div className={`${isLeft ? 'md:text-right' : ''}`}>
                <div
                  className="inline-block font-display font-extrabold text-4xl mb-1"
                  style={{ color: item.color }}
                >
                  {item.year}
                </div>
                <h3 className="font-display font-bold text-base mb-2">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
              </div>
              <div className={`hidden md:flex ${isLeft ? 'justify-start' : 'justify-end'} relative`}>
                <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2">
                  <div
                    className="w-4 h-4 rounded-full border-2"
                    style={{ borderColor: item.color, background: '#080C10' }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ── Team card ───────────────────────────────────────────── */
function TeamCard({ member }: { member: typeof team[number] }) {
  return (
    <div className="card-surface p-7 hover:border-accent/20 hover:-translate-y-1 transition-all duration-200">
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center font-display font-extrabold text-xl text-white mb-5"
        style={{ background: `linear-gradient(135deg, ${member.color1}, ${member.color2})` }}
      >
        {member.name.charAt(0)}
      </div>
      <div className="font-display font-bold mb-0.5">{member.name}</div>
      <div className="text-muted text-xs mb-4">{member.role}</div>
      <div className="flex flex-wrap gap-1.5">
        {member.techs.map((t) => (
          <span key={t} className="text-[0.65rem] font-medium bg-white/[0.05] border border-white/[0.07] px-2 py-0.5 rounded text-muted">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ── Static data ─────────────────────────────────────────── */

const valorColors = ['#00E5FF', '#7B61FF', '#FF6B35']

const valores = [
  { icon: '🎯', title: 'Resultados em Primeiro',    desc: 'Cada decisão de design e código é guiada por uma pergunta: isso vai gerar resultado para o cliente?' },
  { icon: '🔍', title: 'Transparência Total',        desc: 'Sem letra miúda, sem surpresas. Comunicação direta sobre prazo, escopo e investimento.' },
  { icon: '⚡', title: 'Qualidade com Agilidade',   desc: 'Processo ágil não significa entregar qualquer coisa rápido — significa iterar com qualidade.' },
  { icon: '🤝', title: 'Parceria de Longo Prazo',   desc: 'Não somos fornecedores. Somos parceiros que crescem junto com o negócio do cliente.' },
  { icon: '📅', title: 'Compromisso com Prazo',     desc: 'Prazo combinado é prazo cumprido. Planejamos com margem e comunicamos qualquer desvio.' },
  { icon: '📚', title: 'Aprendizado Contínuo',      desc: 'O mundo da tecnologia evolui rápido. Investimos constantemente em atualização técnica.' },
]

const timeline = [
  { year: '2021', color: '#00E5FF', title: 'O início',            desc: 'AspiXeL nasce em BH com foco em sites para pequenas empresas que queriam mais do que um cartão de visitas digital.' },
  { year: '2022', color: '#7B61FF', title: 'Primeiros 10 clientes', desc: 'Consolidamos processos, fechamos contratos recorrentes e entregamos os primeiros e-commerces com resultados concretos.' },
  { year: '2023', color: '#FF6B35', title: 'Sistemas sob medida',  desc: 'Expandimos para automação e desenvolvimento de sistemas internos, dobrando o ticket médio dos projetos.' },
  { year: '2024', color: '#28C840', title: '50 projetos entregues', desc: 'Marcos de 50 projetos e expansão para atender empresas de médio porte em São Paulo, Rio e Brasília.' },
  { year: '2025', color: '#00E5FF', title: 'AspiXeL 2.0',          desc: 'Novo posicionamento B2B, stack moderna com Next.js 14 e foco em ROI mensurável para cada cliente.' },
]

const team = [
  { name: 'Lucas Almeida',  role: 'Full Stack Lead',     color1: '#7B61FF', color2: '#00E5FF', techs: ['Next.js', 'TypeScript', 'Node.js', 'Prisma'] },
  { name: 'Marina Costa',   role: 'UI/UX Designer',      color1: '#FF6B35', color2: '#7B61FF', techs: ['Figma', 'Tailwind', 'Framer', 'Design System'] },
  { name: 'Rafael Santos',  role: 'Backend & DevOps',    color1: '#00E5FF', color2: '#28C840', techs: ['Docker', 'Railway', 'PostgreSQL', 'Redis'] },
  { name: 'Julia Pereira',  role: 'PM & SEO',            color1: '#28C840', color2: '#7B61FF', techs: ['SEO', 'Analytics', 'Notion', 'Scrum'] },
]

const mvp = [
  {
    label: 'Missão', color: '#00E5FF',
    title: 'Transformar negócios com tecnologia',
    desc: 'Entregar soluções digitais que geram resultado real, com transparência e excelência técnica.',
  },
  {
    label: 'Visão', color: '#7B61FF',
    title: 'Ser referência em dev sob medida no Brasil',
    desc: 'A empresa que qualquer PME pensa primeiro quando precisa de um projeto digital de alto impacto.',
  },
  {
    label: 'Proposta de Valor', color: '#FF6B35',
    title: 'ROI mensurável em cada projeto',
    desc: 'Não entregamos apenas código — entregamos crescimento. Cada projeto tem métricas de sucesso definidas.',
  },
]
