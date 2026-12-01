// Recebe o formulário "Start Your Consultation" e guarda na fila. Nada mais: sem e-mail, sem planilha, sem WhatsApp.
// O log nunca tem nome, telefone ou e-mail.
import { randomBytes } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'
import { filaDisponivel, guardar } from '@/lib/lead-queue'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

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
  if (!filaDisponivel()) {
    console.error('lead: fila sem armazenamento (falta o Blob store ligado ao projeto)')
    return NextResponse.json({ ok: false }, { status: 503 })
  }

  const id = randomBytes(5).toString('hex')
  const quando = new Date().toISOString()
  const lead = {
    id,
    quando,
    name,
    email,
    phone,
    website,
    page: texto(b.page, 200),
    first: toque(b.first),
    last: toque(b.last),
    robo: Boolean(texto(b.company_fax, 50)),
    real: process.env.VERCEL_ENV === 'production',
  }

  try {
    await guardar(id, quando, lead)
  } catch (e) {
    console.error('lead: falha ao guardar', e instanceof Error ? e.message.slice(0, 120) : '')
    return NextResponse.json({ ok: false }, { status: 500 })
  }
  console.log(`lead ${id} guardado${lead.robo ? ' (robo)' : ''}`)
  return NextResponse.json({ ok: true })
}
