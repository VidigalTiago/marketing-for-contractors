'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

interface AnnouncementBannerProps {
  message?: string
}

// Aviso de Natal (pedido do Tiago, 24/12/2026): vale até o fim do dia 25 no
// horário de Nova York e depois a faixa volta sozinha ao texto normal.
const FIM_DO_AVISO = Date.parse('2026-12-26T05:00:00Z')
const AVISO = {
  en: "Merry Christmas! We're closed on Dec 24 and 25 and back on Dec 26.",
  pt: 'Feliz Natal! Estaremos fechados nos dias 24 e 25 e voltamos no dia 26.',
}

export default function AnnouncementBanner({ message }: AnnouncementBannerProps) {
  const pathname = usePathname() ?? ''
  const emPortugues = pathname === '/br' || pathname.startsWith('/br/')
  const [avisoNoAr, setAvisoNoAr] = useState(true)

  useEffect(() => {
    if (Date.now() >= FIM_DO_AVISO) setAvisoNoAr(false)
  }, [])

  const text = avisoNoAr
    ? AVISO[emPortugues ? 'pt' : 'en']
    : message ?? 'Only 4 spots available right now for new clients.'

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-red-600 text-white overflow-hidden h-8">
      <div className="flex items-center h-full">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-16">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="text-xs font-semibold uppercase tracking-widest">
              {text}
              <span className="mx-6 opacity-50">—</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
