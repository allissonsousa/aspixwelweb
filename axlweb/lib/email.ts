// src/lib/email.ts
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
const FROM = process.env.RESEND_FROM_EMAIL || 'contato@aspixel.com.br'
const ADMIN = process.env.RESEND_ADMIN_EMAIL || 'admin@aspixel.com.br'

// ─── Notificação de novo orçamento (para o admin) ─────────
export async function sendOrcamentoNotification(data: {
  nome: string; empresa?: string; email: string; whatsapp: string
  tipo: string; funcionalidades: string[]; prazo: string; orcamentoFaixa: string; descricao?: string
}) {
  await resend.emails.send({
    from: FROM,
    to: ADMIN,
    subject: `🚀 Novo orçamento — ${data.tipo} — ${data.nome}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0E1318;color:#F0F4F8;padding:32px;border-radius:12px;">
        <div style="border-bottom:2px solid #00E5FF;padding-bottom:16px;margin-bottom:24px;">
          <h1 style="font-size:22px;color:#00E5FF;margin:0;">AspiXeL — Novo Orçamento</h1>
        </div>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px 0;color:#7A8899;font-size:13px;width:140px;">Nome</td><td style="padding:8px 0;font-weight:600;">${data.nome}</td></tr>
          <tr><td style="padding:8px 0;color:#7A8899;font-size:13px;">Empresa</td><td style="padding:8px 0;">${data.empresa || '—'}</td></tr>
          <tr><td style="padding:8px 0;color:#7A8899;font-size:13px;">E-mail</td><td style="padding:8px 0;"><a href="mailto:${data.email}" style="color:#00E5FF;">${data.email}</a></td></tr>
          <tr><td style="padding:8px 0;color:#7A8899;font-size:13px;">WhatsApp</td><td style="padding:8px 0;"><a href="https://wa.me/55${data.whatsapp.replace(/\D/g,'')}" style="color:#25D366;">${data.whatsapp}</a></td></tr>
          <tr><td colspan="2" style="padding:16px 0 0;"></td></tr>
          <tr><td style="padding:8px 0;color:#7A8899;font-size:13px;">Tipo</td><td style="padding:8px 0;color:#00E5FF;font-weight:600;">${data.tipo}</td></tr>
          <tr><td style="padding:8px 0;color:#7A8899;font-size:13px;">Funcionalidades</td><td style="padding:8px 0;">${data.funcionalidades.join(', ') || '—'}</td></tr>
          <tr><td style="padding:8px 0;color:#7A8899;font-size:13px;">Prazo</td><td style="padding:8px 0;">${data.prazo}</td></tr>
          <tr><td style="padding:8px 0;color:#7A8899;font-size:13px;">Orçamento</td><td style="padding:8px 0;">${data.orcamentoFaixa}</td></tr>
          ${data.descricao ? `<tr><td style="padding:8px 0;color:#7A8899;font-size:13px;vertical-align:top;">Descrição</td><td style="padding:8px 0;">${data.descricao}</td></tr>` : ''}
        </table>
        <div style="margin-top:24px;padding-top:16px;border-top:1px solid #1A2230;">
          <a href="${process.env.NEXTAUTH_URL}/admin" style="background:#00E5FF;color:#000;padding:12px 24px;border-radius:8px;font-weight:700;text-decoration:none;font-size:14px;">Ver no Painel Admin →</a>
        </div>
      </div>
    `,
  })
}

// ─── Confirmação para o cliente ───────────────────────────
export async function sendOrcamentoConfirmation(to: string, nome: string) {
  await resend.emails.send({
    from: FROM,
    to,
    subject: 'AspiXeL — Recebemos seu orçamento! 🚀',
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0E1318;color:#F0F4F8;padding:32px;border-radius:12px;">
        <h1 style="color:#00E5FF;font-size:22px;margin-bottom:16px;">Olá, ${nome}! 👋</h1>
        <p style="color:#7A8899;line-height:1.7;">Recebemos seu pedido de orçamento e nossa equipe já está analisando tudo. Você receberá uma proposta personalizada em até <strong style="color:#F0F4F8;">24 horas úteis</strong>.</p>
        <p style="color:#7A8899;line-height:1.7;margin-top:16px;">Se quiser agilizar, pode nos chamar diretamente no WhatsApp:</p>
        <div style="margin:24px 0;">
          <a href="https://wa.me/${process.env.WHATSAPP_NUMBER}" style="background:#25D366;color:#000;padding:12px 24px;border-radius:8px;font-weight:700;text-decoration:none;font-size:14px;">💬 Falar no WhatsApp</a>
        </div>
        <p style="color:#7A8899;font-size:13px;margin-top:24px;border-top:1px solid #1A2230;padding-top:16px;">AspiXeL — Desenvolvimento Web & Sistemas<br/>contato@aspixel.com.br</p>
      </div>
    `,
  })
}

// ─── Notificação de mensagem de contato ──────────────────
export async function sendContatoNotification(data: {
  nome: string; email: string; assunto: string; mensagem: string; whatsapp?: string
}) {
  await resend.emails.send({
    from: FROM,
    to: ADMIN,
    subject: `📩 Nova mensagem — ${data.assunto} — ${data.nome}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0E1318;color:#F0F4F8;padding:32px;border-radius:12px;">
        <h1 style="font-size:20px;color:#00E5FF;margin-bottom:20px;">Nova Mensagem de Contato</h1>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px 0;color:#7A8899;font-size:13px;width:100px;">De</td><td style="padding:8px 0;font-weight:600;">${data.nome}</td></tr>
          <tr><td style="padding:8px 0;color:#7A8899;font-size:13px;">E-mail</td><td style="padding:8px 0;"><a href="mailto:${data.email}" style="color:#00E5FF;">${data.email}</a></td></tr>
          ${data.whatsapp ? `<tr><td style="padding:8px 0;color:#7A8899;font-size:13px;">WhatsApp</td><td style="padding:8px 0;">${data.whatsapp}</td></tr>` : ''}
          <tr><td style="padding:8px 0;color:#7A8899;font-size:13px;">Assunto</td><td style="padding:8px 0;color:#00E5FF;">${data.assunto}</td></tr>
          <tr><td style="padding:8px 0;color:#7A8899;font-size:13px;vertical-align:top;">Mensagem</td><td style="padding:8px 0;line-height:1.7;">${data.mensagem}</td></tr>
        </table>
      </div>
    `,
  })
}
