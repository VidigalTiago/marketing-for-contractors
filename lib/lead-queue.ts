// Fila dos leads do formulário. O site só GUARDA; quem leva para a planilha e avisa no WhatsApp
// é o Atlas, que vem buscar em /api/lead/fila (nenhuma credencial do Atlas mora aqui).
// Produção e preview: Vercel Blob privado (BLOB_READ_WRITE_TOKEN). `next dev` sem o token: pasta .fila-local/.
// Spec: Atlas/Professor/_base-conhecimento/processo-leads-site-mkt.md
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { get, list, put } from '@vercel/blob'

const PREFIXO = 'leads/'
const LOCAL = path.join(process.cwd(), '.fila-local')

const temBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN)
const podeLocal = () => process.env.NODE_ENV !== 'production'

export function filaDisponivel() {
  return temBlob() || podeLocal()
}

/** Guarda um lead. O nome começa pela data em ISO, então a ordem alfabética é a ordem de chegada. */
export async function guardar(id: string, quando: string, lead: unknown) {
  const nome = `${PREFIXO}${quando.replace(/[:.]/g, '-')}-${id}.json`
  const corpo = JSON.stringify(lead)
  if (temBlob()) {
    await put(nome, corpo, { access: 'private', addRandomSuffix: false, contentType: 'application/json' })
    return nome
  }
  if (!podeLocal()) throw new Error('fila sem armazenamento')
  await fs.mkdir(path.join(LOCAL, PREFIXO), { recursive: true })
  await fs.writeFile(path.join(LOCAL, nome), corpo, 'utf8')
  return nome
}

async function nomes(): Promise<string[]> {
  if (temBlob()) {
    const todos: string[] = []
    let cursor: string | undefined
    do {
      const r = await list({ prefix: PREFIXO, cursor, limit: 1000 })
      todos.push(...r.blobs.map((b) => b.pathname))
      cursor = r.hasMore ? r.cursor : undefined
    } while (cursor)
    return todos.sort()
  }
  if (!podeLocal()) return []
  try {
    return (await fs.readdir(path.join(LOCAL, PREFIXO))).map((n) => PREFIXO + n).sort()
  } catch {
    return []
  }
}

async function ler(nome: string): Promise<string | null> {
  if (temBlob()) {
    const r = await get(nome, { access: 'private' })
    if (!r || r.statusCode !== 200) return null
    return new Response(r.stream).text()
  }
  return fs.readFile(path.join(LOCAL, nome), 'utf8')
}

/** Leads que chegaram depois de `depois` (nome do último já lido), no máximo `limite`. */
export async function lerDepois(depois: string, limite: number) {
  const pendentes = (await nomes()).filter((n) => n > depois).slice(0, limite)
  const itens: { nome: string; lead: unknown }[] = []
  for (const nome of pendentes) {
    const texto = await ler(nome)
    if (texto === null) break // para aqui: o Atlas tenta de novo na próxima rodada, sem pular ninguém
    let lead: unknown = null
    try {
      lead = JSON.parse(texto)
    } catch {
      lead = null
    }
    itens.push({ nome, lead })
  }
  return itens
}
