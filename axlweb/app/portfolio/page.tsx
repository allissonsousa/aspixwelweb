// src/app/portfolio/page.tsx
import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import PortfolioGrid from '@/components/sections/PortfolioGrid'

export const metadata: Metadata = {
  title: 'Portfólio',
  description:
    'Conheça os projetos desenvolvidos pela AspiXeL. Sites, e-commerces e sistemas sob medida com resultados comprovados.',
}

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        {/* Orbs */}
        <div
          className="fixed w-[600px] h-[600px] top-[-120px] left-[-120px] rounded-full pointer-events-none z-0"
          style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.08) 0%, transparent 70%)', filter: 'blur(130px)' }}
        />
        <div
          className="fixed w-[450px] h-[450px] bottom-[-80px] right-[-80px] rounded-full pointer-events-none z-0"
          style={{ background: 'radial-gradient(circle, rgba(123,97,255,0.09) 0%, transparent 70%)', filter: 'blur(130px)' }}
        />

        {/* ── HERO ─────────────────────────────────────────── */}
        <section className="relative z-10 pt-44 pb-14 px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="section-label">Nosso trabalho</span>
            <h1 className="font-display font-extrabold text-[clamp(2.8rem,6vw,5rem)] tracking-[-0.03em] leading-[1.05] mb-5">
              Projetos que
              <br />
              <span className="text-accent">geram resultado</span>
            </h1>
            <p className="text-muted text-[clamp(1rem,1.8vw,1.1rem)] max-w-xl mx-auto leading-[1.8] mb-10">
              Mais de 50 projetos entregues para empresas de todo o Brasil. Cada um com uma história — e números que provam o impacto.
            </p>

            {/* Stats */}
            <div className="inline-flex gap-10 bg-surface border border-white/[0.07] rounded-2xl px-10 py-5 flex-wrap justify-center">
              {heroStats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-display font-extrabold text-[1.9rem] text-accent leading-none">{s.n}</div>
                  <div className="text-muted text-xs mt-1.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── GRID (Client Component — tem filtros e modal) ── */}
        <PortfolioGrid projects={projects} />

        {/* ── CTA ──────────────────────────────────────────── */}
        <section className="relative z-10 py-24 text-center px-6 border-t border-white/[0.07] bg-bg-2">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 700px 350px at 50% 50%, rgba(0,229,255,0.05), transparent)' }}
          />
          <span className="section-label">Próximo projeto</span>
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold tracking-tight max-w-lg mx-auto mb-4">
            O seu pode ser o próximo aqui.
          </h2>
          <p className="text-muted max-w-sm mx-auto mb-9 text-sm">
            Vamos conversar sobre o que você precisa. Orçamento gratuito, sem compromisso.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/orcamento" className="btn-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
                <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              Solicitar Orçamento
            </a>
            <a href="/contato" className="btn-secondary">Falar com a equipe</a>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  )
}

/* ── Static data ─────────────────────────────────────────── */

const heroStats = [
  { n: '+50', label: 'Projetos' },
  { n: '98%', label: 'Satisfação' },
  { n: '3x',  label: 'Conversão média' },
  { n: '12',  label: 'Estados atendidos' },
]

export type Project = {
  id: number
  title: string
  client: string
  sector: string
  location: string
  cat: 'site' | 'ecommerce' | 'sistema' | 'landing'
  featured?: boolean
  result: string
  resultDetail: string
  delivery: string
  desc: string
  longDesc: string
  techs: string[]
  gradient: string
  accentColor: string
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Carvalho Engenharia',
    client: 'Carvalho Engenharia',
    sector: 'Engenharia Civil',
    location: 'Belo Horizonte / MG',
    cat: 'site',
    featured: true,
    result: '+240%',
    resultDetail: 'leads em 60 dias',
    delivery: '18 dias',
    desc: 'Site institucional com portfólio de obras, formulário de orçamento e integração WhatsApp.',
    longDesc: 'Site institucional completo com portfólio de obras em galeria interativa, página de serviços detalhada, formulário de orçamento inteligente com integração WhatsApp e área de depoimentos de clientes. O projeto incluiu estratégia de SEO focada em palavras-chave do setor, resultando em aumento de 240% nos leads orgânicos em 60 dias.',
    techs: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'Vercel', 'Resend'],
    gradient: 'linear-gradient(135deg, #0A1628 0%, #0D2545 100%)',
    accentColor: '#00E5FF',
  },
  {
    id: 2,
    title: 'Boutique Moderna',
    client: 'Boutique Moderna',
    sector: 'Moda Feminina',
    location: 'São Paulo / SP',
    cat: 'ecommerce',
    result: '3x',
    resultDetail: 'no volume de vendas',
    delivery: '25 dias',
    desc: 'Loja virtual com Mercado Pago, gestão de estoque e painel admin customizado.',
    longDesc: 'Loja virtual completa para boutique de moda feminina premium. Integração com Mercado Pago (PIX, cartão, boleto), painel admin customizado para gestão de estoque e pedidos, galeria de produtos com zoom e filtros avançados, e sistema de cupons e promoções. O resultado foi um aumento de 3x nas vendas nos primeiros 3 meses.',
    techs: ['Next.js', 'Mercado Pago API', 'Prisma', 'PostgreSQL', 'Cloudinary', 'Railway'],
    gradient: 'linear-gradient(135deg, #150E2E 0%, #1E1245 100%)',
    accentColor: '#7B61FF',
  },
  {
    id: 3,
    title: 'Distribuidora Prado',
    client: 'Distribuidora Prado Ltda.',
    sector: 'Distribuição',
    location: 'Minas Gerais',
    cat: 'sistema',
    result: '-4h/dia',
    resultDetail: 'trabalho manual eliminado',
    delivery: '45 dias',
    desc: 'Sistema de gestão de pedidos com NF-e automática e dashboard de vendas em tempo real.',
    longDesc: 'Sistema completo de gestão para distribuidora com controle de pedidos, estoque em tempo real, emissão automática de NF-e integrada à SEFAZ, dashboard de KPIs de vendas e relatórios em PDF. A automação eliminou 4 horas de trabalho manual diário, reduzindo erros operacionais em 90%.',
    techs: ['React', 'Node.js', 'PostgreSQL', 'Prisma', 'SEFAZ API', 'Railway', 'Docker'],
    gradient: 'linear-gradient(135deg, #1A0E10 0%, #2E1418 100%)',
    accentColor: '#FF6B35',
  },
  {
    id: 4,
    title: 'ClínicaVita Saúde',
    client: 'ClínicaVita',
    sector: 'Saúde',
    location: 'Rio de Janeiro / RJ',
    cat: 'site',
    result: '+180%',
    resultDetail: 'agendamentos online',
    delivery: '22 dias',
    desc: 'Site com agendamento via Google Calendar, galeria de especialistas e blog SEO.',
    longDesc: 'Site de clínica médica com sistema de agendamento online integrado ao Google Calendar, página de cada especialista com bio e certificações, blog de saúde otimizado para SEO, e formulário de triagem inicial. O volume de agendamentos online aumentou 180% em 45 dias após o lançamento.',
    techs: ['Next.js', 'Google Calendar API', 'Tailwind', 'Prisma', 'Vercel', 'SendGrid'],
    gradient: 'linear-gradient(135deg, #0A1E14 0%, #0D2E1A 100%)',
    accentColor: '#28C840',
  },
  {
    id: 5,
    title: 'MaxFit — Lançamento',
    client: 'MaxFit Programa',
    sector: 'Fitness / Digital',
    location: 'São Paulo / SP',
    cat: 'landing',
    result: '8.4%',
    resultDetail: 'taxa de conversão',
    delivery: '7 dias',
    desc: 'Landing de alta conversão com vídeo hero, countdown e checkout integrado.',
    longDesc: 'Landing page de alta conversão para lançamento de programa fitness digital. Hero com vídeo background, seção de countdown, depoimentos com foto, FAQ integrado e checkout one-click. Otimizada para Google Ads com pixels de conversão configurados. Taxa de conversão final: 8.4%.',
    techs: ['Next.js', 'Hotjar', 'Google Tag Manager', 'Meta Pixel', 'Vercel'],
    gradient: 'linear-gradient(135deg, #1A1200 0%, #2E2000 100%)',
    accentColor: '#FFC107',
  },
  {
    id: 6,
    title: 'TechFlux Dashboard',
    client: 'TechFlux Sistemas',
    sector: 'SaaS / Infraestrutura',
    location: 'Remoto',
    cat: 'sistema',
    featured: false,
    result: '2.000+',
    resultDetail: 'usuários ativos',
    delivery: '60 dias',
    desc: 'Plataforma SaaS de monitoramento com alertas em tempo real e relatórios automáticos.',
    longDesc: 'Plataforma SaaS de monitoramento de infraestrutura com alertas em tempo real via email e Slack, histórico de métricas com gráficos interativos, dashboard multi-tenant com permissões granulares e relatórios automáticos em PDF. Hoje com mais de 2.000 usuários ativos.',
    techs: ['Next.js', 'Node.js', 'WebSockets', 'PostgreSQL', 'Redis', 'Chart.js', 'Stripe', 'Vercel'],
    gradient: 'linear-gradient(135deg, #001A20 0%, #002E38 100%)',
    accentColor: '#00E5FF',
  },
  {
    id: 7,
    title: 'Armazém do Chef',
    client: 'Armazém do Chef',
    sector: 'Gastronomia',
    location: 'Belo Horizonte / MG',
    cat: 'ecommerce',
    result: '+150',
    resultDetail: 'assinantes recorrentes',
    delivery: '32 dias',
    desc: 'E-commerce gourmet com sistema de assinatura mensal e curadoria personalizada.',
    longDesc: 'E-commerce de produtos gourmet com diferencial de sistema de assinatura mensal (caixas curadas). Integração com Correios e transportadoras, área de clientes com histórico de pedidos e programa de fidelidade por pontos. Em 6 meses, acumulou mais de 150 assinantes recorrentes.',
    techs: ['Next.js', 'Stripe', 'Correios API', 'Prisma', 'PostgreSQL', 'Cloudinary'],
    gradient: 'linear-gradient(135deg, #20100A 0%, #361A0D 100%)',
    accentColor: '#FF6B35',
  },
  {
    id: 8,
    title: 'Imóveis Prime',
    client: 'Imóveis Prime Consultoria',
    sector: 'Imobiliário',
    location: 'São Paulo / SP',
    cat: 'site',
    result: '+320%',
    resultDetail: 'tráfego orgânico',
    delivery: '38 dias',
    desc: 'Portal imobiliário com busca avançada, tour virtual 360° e integração CRM.',
    longDesc: 'Portal imobiliário com busca avançada por filtros (tipo, valor, bairro, metragem), tour virtual 360° via Matterport, calculadora de financiamento interativa e integração com CRM RD Station para nutrição de leads. O tráfego orgânico cresceu 320% em 90 dias.',
    techs: ['Next.js', 'RD Station CRM', 'Matterport', 'Google Maps API', 'PostgreSQL', 'Vercel'],
    gradient: 'linear-gradient(135deg, #0A0A20 0%, #10103C 100%)',
    accentColor: '#7B61FF',
  },
  {
    id: 9,
    title: 'Academia ProFit',
    client: 'Academia ProFit',
    sector: 'Fitness',
    location: 'Curitiba / PR',
    cat: 'landing',
    result: '+90',
    resultDetail: 'matrículas no 1º mês',
    delivery: '10 dias',
    desc: 'Landing de captação com depoimentos em vídeo, planos comparativos e automação de e-mail.',
    longDesc: 'Landing page focada em captação de matrículas para academia. Seção de depoimentos com vídeos reais, tabela comparativa de planos, countdown de oferta especial e formulário com automação de e-mail via SendGrid. Gerou 90 novas matrículas no primeiro mês após o lançamento.',
    techs: ['Next.js', 'SendGrid', 'Google Analytics 4', 'Meta Pixel', 'Vercel'],
    gradient: 'linear-gradient(135deg, #0E1A0A 0%, #18300E 100%)',
    accentColor: '#28C840',
  },
]
