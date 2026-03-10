// src/app/api/contato/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { contatoSchema } from '@/lib/validations'
import { sendContatoNotification } from '@/lib/email'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = contatoSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const contato = await prisma.contato.create({ data: parsed.data })

    // Notifica admin por e-mail
    sendContatoNotification(parsed.data).catch(console.error)

    return NextResponse.json({ success: true, id: contato.id }, { status: 201 })
  } catch (err) {
    console.error('[POST /api/contato]', err)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
