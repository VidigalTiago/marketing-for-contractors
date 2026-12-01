'use client'

import { useEffect, useState } from 'react'
import ContactModal from '@/components/contact-modal'
import { CONSULTATION_EVENT, CONSULTATION_HASH, saveFirstTouch } from '@/lib/consultation'

/** Montado uma vez no layout raiz: abre o formulário para qualquer botão ou link de consulta. */
export default function ConsultationHost() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    saveFirstTouch()
    const abrir = () => setOpen(true)
    const clique = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a')
      if (a && a.getAttribute('href') === CONSULTATION_HASH) {
        e.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener(CONSULTATION_EVENT, abrir)
    document.addEventListener('click', clique, true)
    return () => {
      window.removeEventListener(CONSULTATION_EVENT, abrir)
      document.removeEventListener('click', clique, true)
    }
  }, [])

  return <ContactModal open={open} onClose={() => setOpen(false)} />
}
