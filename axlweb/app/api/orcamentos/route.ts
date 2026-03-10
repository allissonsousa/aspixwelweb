// src/app/api/orcamentos/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { orcamentoSchema } from '@/lib/validations'
import { sendOrcamentoNotification, sendOrcamentoConfirmation } from '@/lib/email'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = orcamentoSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const data = parsed.data

    // Salva no banco
    const orcamento = await prisma.orcamento.create({ data })

    // Envia e-mails em paralelo (não bloqueia a resposta)
    Promise.all([
      sendOrcamentoNotification(data).catch(console.error),
      sendOrcamentoConfirmation(data.email, data.nome).catch(console.error),
    ])

    return NextResponse.json({ success: true, id: orcamento.id }, { status: 201 })
  } catch (err) {
    console.error('[POST /api/orcamentos]', err)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

// Admin: listar orçamentos
export async function GET(req: NextRequest) {
  // Verificar autenticação básica via header (proteção simples para admin)
  const auth = req.headers.get('x-admin-key')
  if (auth !== process.env.NEXTAUTH_SECRET) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }

  const orcamentos = await prisma.orcamento.findMany({
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(orcamentos)
}
