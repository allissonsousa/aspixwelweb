// src/lib/validations.ts
import { z } from 'zod'

export const orcamentoSchema = z.object({
  tipo: z.string().min(1, 'Selecione o tipo de projeto'),
  funcionalidades: z.array(z.string()).default([]),
  prazo: z.string().min(1, 'Selecione um prazo'),
  orcamentoFaixa: z.string().min(1, 'Selecione uma faixa de orçamento'),
  nome: z.string().min(2, 'Nome deve ter ao menos 2 caracteres'),
  empresa: z.string().optional(),
  email: z.string().email('E-mail inválido'),
  whatsapp: z.string().min(10, 'WhatsApp inválido'),
  descricao: z.string().optional(),
  temSite: z.string().optional(),
  origem: z.string().optional(),
})

export const contatoSchema = z.object({
  nome: z.string().min(2, 'Nome obrigatório'),
  empresa: z.string().optional(),
  email: z.string().email('E-mail inválido'),
  whatsapp: z.string().optional(),
  assunto: z.string().min(1, 'Selecione um assunto'),
  mensagem: z.string().min(10, 'Mensagem deve ter ao menos 10 caracteres'),
})

export const avaliacaoSchema = z.object({
  nome: z.string().optional(),
  empresa: z.string().optional(),
  nota: z.number().int().min(0).max(10),
  comentario: z.string().min(20, 'Comentário deve ter ao menos 20 caracteres'),
})

export type OrcamentoInput = z.infer<typeof orcamentoSchema>
export type ContatoInput = z.infer<typeof contatoSchema>
export type AvaliacaoInput = z.infer<typeof avaliacaoSchema>
