'use client'

import Navbar from '@/components/navbar'
import { openConsultation } from '@/lib/consultation'

export default function NavbarCTAWrapper() {
  return <Navbar onCTAClick={openConsultation} />
}
