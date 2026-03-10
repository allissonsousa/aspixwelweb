// src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import crypto from 'crypto'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Hash de IP para anti-spam (nunca armazenamos o IP raw)
export function hashIp(ip: string): string {
  return crypto.createHash('sha256').update(ip + process.env.NEXTAUTH_SECRET).digest('hex')
}

// Extrai IP real do request
export function getClientIp(request: Request): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    request.headers.get('x-real-ip') ||
    '127.0.0.1'
  )
}

// Formata data em pt-BR
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(date)
}

// Estrelas baseado na nota (0-10)
export function notaToStars(nota: number): string {
  const stars = Math.round((nota / 10) * 5)
  return '★'.repeat(stars) + '☆'.repeat(5 - stars)
}
