// "Start Your Consultation" abre o formulário (components/contact-modal.tsx), não mais o Calendly.
// Quem tem um botão chama openConsultation(); quem tem um link usa href={CTA_URL} ('#consultation'),
// e o ConsultationHost (no layout raiz) intercepta o clique.
// Spec: Atlas/Professor/_base-conhecimento/processo-leads-site-mkt.md

export const CONSULTATION_HASH = '#consultation'
export const CONSULTATION_EVENT = 'mfc:consultation'
const FIRST_TOUCH_KEY = 'mfc_first_touch'
const CAMPOS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'msclkid'] as const

export type Touch = Partial<Record<(typeof CAMPOS)[number] | 'landing' | 'referrer', string>>

export function openConsultation() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(CONSULTATION_EVENT))
}

function lerUrl(): Touch {
  const p = new URLSearchParams(window.location.search)
  const t: Touch = {}
  for (const c of CAMPOS) {
    const v = p.get(c)
    if (v) t[c] = v.slice(0, 200)
  }
  return t
}

/** Guarda a origem da primeira página da visita (roda uma vez por sessão do navegador). */
export function saveFirstTouch() {
  try {
    if (sessionStorage.getItem(FIRST_TOUCH_KEY)) return
    const t: Touch = { ...lerUrl(), landing: window.location.pathname.slice(0, 200) }
    if (document.referrer && !document.referrer.startsWith(window.location.origin)) {
      t.referrer = document.referrer.slice(0, 200)
    }
    sessionStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(t))
  } catch {
    // navegador sem sessionStorage: o lead segue sem origem
  }
}

export function getTouches(): { first: Touch; last: Touch } {
  let first: Touch = {}
  try {
    first = JSON.parse(sessionStorage.getItem(FIRST_TOUCH_KEY) || '{}')
  } catch {
    first = {}
  }
  return { first, last: lerUrl() }
}
