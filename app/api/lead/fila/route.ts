// Porta por onde o Atlas busca os leads: GET /api/lead/fila?depois=<nome do último lido>
// Só responde a quem manda o segredo (LEAD_FILA_SEGREDO) no cabeçalho x-fila-segredo. Só lê, nunca apaga.
import { createHash, timingSafeEqual } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'
import { lerDepois } from '@/lib/lead-queue'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const resumo = (s: string) => createHash('sha256').update(s).digest()

export async function GET(req: NextRequest) {
  const segredo = process.env.LEAD_FILA_SEGREDO || ''
  if (segredo.length < 32) return NextResponse.json({ ok: false }, { status: 503 })
  const veio = req.headers.get('x-fila-segredo') || ''
  if (!timingSafeEqual(resumo(veio), resumo(segredo))) return NextResponse.json({ ok: false }, { status: 401 })

  const depois = (req.nextUrl.searchParams.get('depois') || '').slice(0, 200)
  try {
    const itens = await lerDepois(depois, 20)
    return NextResponse.json({ ok: true, itens }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (e) {
    console.error('fila: falha ao ler', e instanceof Error ? e.message.slice(0, 120) : '')
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
