'use client'
// src/app/admin/login/page.tsx
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true); setError('')
    const res = await signIn('credentials', { email, password, redirect: false })
    if (res?.ok) {
      router.push('/admin')
    } else {
      setError('E-mail ou senha incorretos.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#080C10] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="font-display font-extrabold text-3xl text-[#F0F4F8]">
            Aspi<span className="text-[#00E5FF]">XeL</span>
          </span>
          <p className="text-[#7A8899] text-sm mt-2">Painel Administrativo</p>
        </div>
        <form onSubmit={handleSubmit}
          className="bg-[#141A22] border border-white/[0.07] rounded-2xl p-8 flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-[#7A8899] tracking-wide">E-mail</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
              placeholder="admin@aspixel.com.br"
              className="bg-[#080C10] border border-white/10 rounded-lg px-4 py-3 text-[#F0F4F8] text-sm outline-none focus:border-[#00E5FF]/40 transition-colors placeholder:text-[#7A8899]/50" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-[#7A8899] tracking-wide">Senha</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
              placeholder="••••••••"
              className="bg-[#080C10] border border-white/10 rounded-lg px-4 py-3 text-[#F0F4F8] text-sm outline-none focus:border-[#00E5FF]/40 transition-colors placeholder:text-[#7A8899]/50" />
          </div>
          {error && <p className="text-red-400 text-xs text-center">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full bg-[#00E5FF] text-black font-bold py-3 rounded-lg text-sm transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            style={{ boxShadow: '0 0 20px rgba(0,229,255,0.3)' }}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
        <p className="text-center text-xs text-[#7A8899] mt-4">
          <a href="/" className="hover:text-white transition-colors">← Voltar ao site</a>
        </p>
      </div>
    </div>
  )
}
