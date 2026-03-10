// src/app/admin/page.tsx
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'
import AdminClient from './AdminClient'

export const metadata = { title: 'Painel Admin' }

export default async function AdminPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/admin/login')

  const [orcamentos, avaliacoes, contatos] = await Promise.all([
    prisma.orcamento.findMany({ orderBy: { createdAt: 'desc' }, take: 50 }),
    prisma.avaliacao.findMany({ where: { deletada: false }, orderBy: { createdAt: 'desc' } }),
    prisma.contato.findMany({ orderBy: { createdAt: 'desc' }, take: 50 }),
  ])

  const stats = {
    totalOrcamentos: orcamentos.length,
    novosOrcamentos: orcamentos.filter(o => o.status === 'NOVO').length,
    totalAvaliacoes: avaliacoes.length,
    mediaAvaliacoes: avaliacoes.length
      ? (avaliacoes.reduce((s, a) => s + a.nota, 0) / avaliacoes.length).toFixed(1)
      : '—',
    mensagensNaoLidas: contatos.filter(c => !c.lido).length,
  }

  return (
    <AdminClient
      stats={stats}
      orcamentos={orcamentos.map(o => ({ ...o, createdAt: formatDate(o.createdAt), updatedAt: formatDate(o.updatedAt) }))}
      avaliacoes={avaliacoes.map(a => ({ ...a, createdAt: formatDate(a.createdAt) }))}
      contatos={contatos.map(c => ({ ...c, createdAt: formatDate(c.createdAt) }))}
      adminName={session.user?.name || 'Admin'}
    />
  )
}
