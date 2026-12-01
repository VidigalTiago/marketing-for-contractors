// Recebe o formulário "Start Your Consultation" e acrescenta a linha na planilha "Leads · MKT For Contractors",
// por um Apps Script do Google que só sabe acrescentar linha naquela planilha (LEAD_SCRIPT_URL + LEAD_SCRIPT_SEGREDO).
// O aviso no WhatsApp não sai daqui: o Atlas lê a planilha e avisa. O log nunca tem nome, telefone ou e-mail.
// Spec: Atlas/Professor/_base-conhecimento/processo-leads-site-mkt.md
import { randomBytes } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 30

const DOMINIOS = ['mktforcontractors.com', 'www.mktforcontractors.com']
const TOQUE = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'msclkid', 'landing', 'referrer']

const texto = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : '')

function toque(v: unknown) {
  const t: Record<string, string> = {}
  if (v && typeof v === 'object') {
    for (const c of TOQUE) {
      const x = texto((v as Record<string, unknown>)[c], 200)
      if (x) t[c] = x
    }
  }
  return t
}

function origemAceita(req: NextRequest) {
  const de = req.headers.get('origin') || req.headers.get('referer') || ''
  let host = ''
  try {
    host = new URL(de).hostname
  } catch {
    return false
  }
  if (DOMINIOS.includes(host)) return true
  if (process.env.VERCEL_ENV !== 'production') return host === 'localhost' || host === '127.0.0.1' || host.endsWith('.vercel.app')
  return false
}

// mesma regra de origem das planilhas de cliente (Atlas/Marketing-Ops/scripts/milher-leads.mjs)
function origem(v: Record<string, string>) {
  if (v.gclid || (/google/i.test(v.utm_source || '') && /cpc|ppc|paid/i.test(v.utm_medium || ''))) return 'Google Ads'
  if (v.fbclid || /facebook|instagram|meta/i.test(v.utm_source || '')) return 'Instagram / Facebook'
  if (v.msclkid || /bing/i.test(v.utm_source || '')) return 'Microsoft Ads'
  if (v.utm_source) return v.utm_source
  const ref = v.referrer || ''
  if (/google\.|bing\.|duckduckgo\.|yahoo\./i.test(ref)) return 'Busca orgânica'
  if (/chatgpt|openai|perplexity|claude\.ai|gemini/i.test(ref)) return 'IA'
  if (ref) {
    try {
      return new URL(ref).hostname.replace(/^www\./, '')
    } catch {
      return 'Site'
    }
  }
  return 'Site (direto)'
}

function telefone(t: string) {
  let d = t.replace(/\D/g, '')
  if (d.length === 11 && d[0] === '1') d = d.slice(1)
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : t
}

const emSP = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', ...o }).format(d)

export async function POST(req: NextRequest) {
  if (!origemAceita(req)) return NextResponse.json({ ok: false }, { status: 403 })
  if (Number(req.headers.get('content-length') || 0) > 8000) return NextResponse.json({ ok: false }, { status: 413 })

  let b: Record<string, unknown>
  try {
    b = await req.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const name = texto(b.name, 120)
  const email = texto(b.email, 160)
  const phone = texto(b.phone, 40)
  const website = texto(b.website, 200)
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.replace(/\D/g, '').length < 7) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 422 })
  }
  // campo escondido preenchido: é robô. Responde como se tivesse dado certo e não guarda nada.
  if (texto(b.company_fax, 50)) {
    console.log('lead descartado (robo)')
    return NextResponse.json({ ok: true })
  }

  const url = process.env.LEAD_SCRIPT_URL || ''
  const segredo = process.env.LEAD_SCRIPT_SEGREDO || ''
  if (!url.startsWith('https://script.google.com/') || segredo.length < 32) {
    console.error('lead: falta LEAD_SCRIPT_URL ou LEAD_SCRIPT_SEGREDO')
    return NextResponse.json({ ok: false }, { status: 503 })
  }

  const first = toque(b.first)
  const v = { ...first, ...toque(b.last) } // último clique manda; o primeiro toque completa
  if (!v.referrer && first.referrer) v.referrer = first.referrer
  const page = texto(b.page, 200)
  const real = process.env.VERCEL_ENV === 'production'
  const agora = new Date()
  const id = 'WEB-' + randomBytes(5).toString('hex')
  const obs = [!real && 'TESTE', v.utm_term && `palavra: ${v.utm_term}`, first.landing && first.landing !== page && `entrou por: ${first.landing}`]
    .filter(Boolean)
    .join(' · ')
  // colunas A:L da aba Leads
  const linha = [
    emSP(agora, { day: '2-digit', month: '2-digit', year: 'numeric' }),
    emSP(agora, { hour: '2-digit', minute: '2-digit' }),
    name,
    email,
    telefone(phone),
    website,
    origem(v),
    page,
    v.utm_campaign || '',
    'Novo',
    obs,
    id,
  ]

  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ segredo, linha }),
      signal: AbortSignal.timeout(25000),
    })
    const j = (await r.json()) as { ok?: boolean; erro?: string }
    if (!j.ok) throw new Error('script recusou: ' + String(j.erro || r.status).slice(0, 40))
  } catch (e) {
    console.error('lead: falha ao gravar na planilha', e instanceof Error ? e.message.slice(0, 120) : '')
    return NextResponse.json({ ok: false }, { status: 502 })
  }
  console.log(`lead ${id} gravado na planilha`)
  return NextResponse.json({ ok: true })
}
