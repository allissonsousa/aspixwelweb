'use client'
// src/app/admin/AdminClient.tsx
import { useState } from 'react'
import { signOut } from 'next-auth/react'

type Tab = 'orcamentos' | 'avaliacoes' | 'contatos'

const statusColors: Record<string, string> = {
  NOVO: 'bg-accent/10 text-accent border-accent/20',
  EM_ANALISE: 'bg-accent2/10 text-accent2 border-accent2/20',
  PROPOSTA_ENVIADA: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  NEGOCIANDO: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  FECHADO: 'bg-green-500/10 text-green-400 border-green-500/20',
  DESCARTADO: 'bg-red-500/10 text-red-400 border-red-500/20',
}
const statusLabels: Record<string, string> = {
  NOVO: 'Novo', EM_ANALISE: 'Em análise', PROPOSTA_ENVIADA: 'Proposta enviada',
  NEGOCIANDO: 'Negociando', FECHADO: 'Fechado', DESCARTADO: 'Descartado',
}

export default function AdminClient({ stats, orcamentos, avaliacoes, contatos, adminName }: any) {
  const [tab, setTab] = useState<Tab>('orcamentos')
  const [avaliacoesList, setAvaliacoesList] = useState(avaliacoes)
  const [search, setSearch] = useState('')

  async function deleteAvaliacao(id: string) {
    if (!confirm('Excluir esta avaliação?')) return
    await fetch(`/api/avaliacoes/${id}`, { method: 'DELETE' })
    setAvaliacoesList((prev: any[]) => prev.filter((a: any) => a.id !== id))
  }

  const filteredOrcamentos = orcamentos.filter((o: any) =>
    o.nome.toLowerCase().includes(search.toLowerCase()) ||
    o.email.toLowerCase().includes(search.toLowerCase()) ||
    o.tipo.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-[#080C10] text-[#F0F4F8] font-sans">
      {/* Header */}
      <header className="border-b border-white/[0.07] bg-[#0E1318]/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-display font-extrabold text-xl">Aspi<span className="text-[#00E5FF]">XeL</span></span>
            <span className="text-xs text-[#7A8899] border border-white/10 px-2 py-0.5 rounded">Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-[#7A8899]">Olá, <strong className="text-white">{adminName}</strong></span>
            <button onClick={() => signOut({ callbackUrl: '/admin/login' })}
              className="text-xs text-[#7A8899] hover:text-white border border-white/10 px-3 py-1.5 rounded-md transition-colors">
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-10">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">
          {[
            { label: 'Total orçamentos', value: stats.totalOrcamentos, color: '#00E5FF' },
            { label: 'Novos', value: stats.novosOrcamentos, color: '#28C840' },
            { label: 'Avaliações', value: stats.totalAvaliacoes, color: '#7B61FF' },
            { label: 'Média avaliações', value: stats.mediaAvaliacoes, color: '#FFC107' },
            { label: 'Msgs não lidas', value: stats.mensagensNaoLidas, color: '#FF6B35' },
          ].map(s => (
            <div key={s.label} className="bg-[#141A22] border border-white/[0.07] rounded-xl p-5">
              <div className="font-display text-2xl font-extrabold" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs text-[#7A8899] mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-white/[0.07] pb-4">
          {([
            { key: 'orcamentos', label: `Orçamentos (${orcamentos.length})` },
            { key: 'avaliacoes', label: `Avaliações (${avaliacoesList.length})` },
            { key: 'contatos', label: `Mensagens (${contatos.length})` },
          ] as { key: Tab; label: string }[]).map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                tab === t.key
                  ? 'bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/25'
                  : 'text-[#7A8899] hover:text-white'
              }`}>
              {t.label}
            </button>
          ))}

          {tab === 'orcamentos' && (
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar por nome, e-mail ou tipo..."
              className="ml-auto bg-[#141A22] border border-white/[0.07] rounded-lg px-3 py-1.5 text-sm text-[#F0F4F8] outline-none w-64 placeholder:text-[#7A8899] focus:border-[#00E5FF]/30"
            />
          )}
        </div>

        {/* ORÇAMENTOS */}
        {tab === 'orcamentos' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[#7A8899] text-xs tracking-wide border-b border-white/[0.07]">
                  <th className="pb-3 pr-4 font-medium">Data</th>
                  <th className="pb-3 pr-4 font-medium">Nome / Empresa</th>
                  <th className="pb-3 pr-4 font-medium">Contato</th>
                  <th className="pb-3 pr-4 font-medium">Tipo</th>
                  <th className="pb-3 pr-4 font-medium">Orçamento</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrcamentos.map((o: any) => (
                  <tr key={o.id} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 pr-4 text-[#7A8899] whitespace-nowrap">{o.createdAt}</td>
                    <td className="py-3 pr-4">
                      <div className="font-medium">{o.nome}</div>
                      {o.empresa && <div className="text-xs text-[#7A8899]">{o.empresa}</div>}
                    </td>
                    <td className="py-3 pr-4">
                      <a href={`mailto:${o.email}`} className="text-[#00E5FF] hover:underline block text-xs">{o.email}</a>
                      <a href={`https://wa.me/55${o.whatsapp?.replace(/\D/g,'')}`} target="_blank" className="text-[#25D366] hover:underline block text-xs">{o.whatsapp}</a>
                    </td>
                    <td className="py-3 pr-4">
                      <span className="text-xs bg-white/5 border border-white/10 px-2 py-0.5 rounded">{o.tipo}</span>
                    </td>
                    <td className="py-3 pr-4 text-xs text-[#7A8899]">{o.orcamentoFaixa}</td>
                    <td className="py-3">
                      <span className={`text-xs border px-2 py-0.5 rounded-full font-medium ${statusColors[o.status] || ''}`}>
                        {statusLabels[o.status] || o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredOrcamentos.length === 0 && (
              <div className="text-center py-16 text-[#7A8899]">Nenhum orçamento encontrado.</div>
            )}
          </div>
        )}

        {/* AVALIAÇÕES */}
        {tab === 'avaliacoes' && (
          <div className="grid gap-4">
            {avaliacoesList.map((a: any) => (
              <div key={a.id} className="bg-[#141A22] border border-white/[0.07] rounded-xl p-5 flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-display font-bold text-lg text-[#00E5FF]">{a.nota}/10</span>
                    <span className="text-yellow-400 text-sm">{'★'.repeat(Math.round(a.nota/2))}{'☆'.repeat(5-Math.round(a.nota/2))}</span>
                    <span className="text-xs text-[#7A8899]">{a.createdAt}</span>
                    {!a.aprovada && <span className="text-xs bg-orange-500/10 text-orange-400 border border-orange-500/20 px-2 py-0.5 rounded-full">Oculta</span>}
                  </div>
                  <p className="text-sm text-[#7A8899] italic mb-2">"{a.comentario}"</p>
                  <div className="text-xs text-[#7A8899]">
                    {a.nome || 'Anônimo'}{a.empresa ? ` — ${a.empresa}` : ''}
                  </div>
                </div>
                <button onClick={() => deleteAvaliacao(a.id)}
                  className="text-xs text-red-400 hover:text-red-300 border border-red-500/20 px-3 py-1.5 rounded-lg transition-colors flex-shrink-0">
                  Excluir
                </button>
              </div>
            ))}
            {avaliacoesList.length === 0 && (
              <div className="text-center py-16 text-[#7A8899]">Nenhuma avaliação ainda.</div>
            )}
          </div>
        )}

        {/* CONTATOS */}
        {tab === 'contatos' && (
          <div className="grid gap-4">
            {contatos.map((c: any) => (
              <div key={c.id} className={`bg-[#141A22] border rounded-xl p-5 ${!c.lido ? 'border-[#00E5FF]/20' : 'border-white/[0.07]'}`}>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{c.nome}</span>
                      {!c.lido && <span className="w-2 h-2 rounded-full bg-[#00E5FF]" />}
                    </div>
                    <div className="text-xs text-[#7A8899] mt-0.5">{c.empresa && `${c.empresa} · `}{c.createdAt}</div>
                  </div>
                  <span className="text-xs bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 px-2 py-0.5 rounded-full">{c.assunto}</span>
                </div>
                <p className="text-sm text-[#7A8899] leading-relaxed mb-3">{c.mensagem}</p>
                <div className="flex gap-3 flex-wrap">
                  <a href={`mailto:${c.email}`} className="text-xs text-[#00E5FF] hover:underline">{c.email}</a>
                  {c.whatsapp && <a href={`https://wa.me/55${c.whatsapp.replace(/\D/g,'')}`} target="_blank" className="text-xs text-[#25D366] hover:underline">{c.whatsapp}</a>}
                </div>
              </div>
            ))}
            {contatos.length === 0 && (
              <div className="text-center py-16 text-[#7A8899]">Nenhuma mensagem ainda.</div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
