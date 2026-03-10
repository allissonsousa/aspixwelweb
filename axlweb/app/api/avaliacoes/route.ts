// src/app/api/avaliacoes/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { avaliacaoSchema } from '@/lib/validations'
import { hashIp, getClientIp } from '@/lib/utils'

// GET — Avaliações públicas aprovadas
export async function GET() {
  const avaliacoes = await prisma.avaliacao.findMany({
    where: { aprovada: true, deletada: false },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true, nome: true, empresa: true,
      nota: true, comentario: true, createdAt: true,
    },
  })

  const media = avaliacoes.length
    ? (avaliacoes.reduce((s, a) => s + a.nota, 0) / avaliacoes.length).toFixed(1)
    : '0'

  return NextResponse.json({ avaliacoes, media, total: avaliacoes.length })
}

// POST — Nova avaliação pública (sem login)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = avaliacaoSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const ip = getClientIp(req)
    const ipHash = hashIp(ip)

    // Rate limit: 1 avaliação por IP nas últimas 24h
    const recente = await prisma.avaliacao.findFirst({
      where: {
        ipHash,
        createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
      },
    })

    if (recente) {
      return NextResponse.json(
        { error: 'Você já enviou uma avaliação recentemente. Tente novamente em 24h.' },
        { status: 429 }
      )
    }

    const avaliacao = await prisma.avaliacao.create({
      data: { ...parsed.data, ipHash },
      select: { id: true, nome: true, nota: true, comentario: true, createdAt: true },
    })

    return NextResponse.json({ success: true, avaliacao }, { status: 201 })
  } catch (err) {
    console.error('[POST /api/avaliacoes]', err)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
