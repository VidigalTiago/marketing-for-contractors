'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { X, ArrowRight, Loader2 } from 'lucide-react'
import { trackEvent } from '@/lib/mixpanel'
import { getTouches } from '@/lib/consultation'

interface ContactModalProps {
  open: boolean
  onClose: () => void
}

const VAZIO = { name: '', email: '', phone: '', website: '', company_fax: '' }

const campo =
  'w-full border border-[#D0D5DD] bg-white px-3 py-2.5 text-base sm:text-sm text-[#0A0A0A] placeholder:text-[#98A2B3] focus:outline-none focus:border-[#1565D8] transition-colors'
const rotulo = 'block text-xs font-semibold text-[#0A0A0A] mb-1.5 uppercase tracking-wider'

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const router = useRouter()
  const [form, setForm] = useState(VAZIO)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const primeiro = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    trackEvent('consultation_form_opened', { path: window.location.pathname })
    primeiro.current?.focus()
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', tecla)
    const rolagem = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', tecla)
      document.body.style.overflow = rolagem
    }
  }, [open, onClose])

  if (!open) return null

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (sending) return
    setSending(true)
    setError('')
    try {
      const r = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, page: window.location.pathname, ...getTouches() }),
      })
      if (!r.ok) throw new Error(String(r.status))
      trackEvent('consultation_form_submitted', { path: window.location.pathname })
      setForm(VAZIO)
      onClose()
      router.push('/thank-you')
    } catch {
      setError(
        'Something went wrong and your request was not sent. Please try again, or email contact@mktforcontractors.com.'
      )
      setSending(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#0A0A0A]/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white w-full max-w-md max-h-[90vh] overflow-y-auto border border-[#D0D5DD] shadow-2xl">
        <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-[#1565D8]" />
        <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-[#1565D8]" />

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#D0D5DD]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-4 h-px bg-[#1565D8]" />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#1565D8]">
                Free Assessment
              </span>
            </div>
            <h2 id="modal-title" className="text-lg font-extrabold text-[#0A0A0A]">
              Start Your Consultation
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#667085] hover:text-[#0A0A0A] transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="lead-name" className={rotulo}>
              Name <span className="text-[#1565D8]">*</span>
            </label>
            <input
              ref={primeiro}
              id="lead-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              maxLength={120}
              autoComplete="name"
              placeholder="John Smith"
              className={campo}
            />
          </div>

          <div>
            <label htmlFor="lead-email" className={rotulo}>
              Email <span className="text-[#1565D8]">*</span>
            </label>
            <input
              id="lead-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              maxLength={160}
              autoComplete="email"
              placeholder="john@company.com"
              className={campo}
            />
          </div>

          <div>
            <label htmlFor="lead-phone" className={rotulo}>
              Phone <span className="text-[#1565D8]">*</span>
            </label>
            <input
              id="lead-phone"
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              maxLength={40}
              autoComplete="tel"
              placeholder="(555) 000-0000"
              className={campo}
            />
          </div>

          <div>
            <label htmlFor="lead-website" className={rotulo}>
              Website
            </label>
            <input
              id="lead-website"
              name="website"
              value={form.website}
              onChange={handleChange}
              maxLength={200}
              autoComplete="url"
              inputMode="url"
              placeholder="yourcompany.com"
              className={campo}
            />
          </div>

          {/* Campo escondido: gente não vê nem preenche, robô preenche */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="lead-company-fax">Company fax</label>
            <input
              id="lead-company-fax"
              name="company_fax"
              value={form.company_fax}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs text-[#B42318] leading-relaxed">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            data-event="consultation_form_submit"
            className="w-full flex items-center justify-center gap-2 bg-[#1565D8] text-white font-semibold py-3.5 text-sm hover:bg-[#1255c0] disabled:opacity-70 transition-colors duration-200"
          >
            {sending ? (
              <>
                Sending
                <Loader2 size={16} className="animate-spin" />
              </>
            ) : (
              <>
                Request My Consultation
                <ArrowRight size={16} />
              </>
            )}
          </button>

          <p className="text-[11px] text-[#667085] text-center">
            No commitment required. I&apos;ll follow up within 1–2 business days.
          </p>
        </form>
      </div>
    </div>
  )
}
