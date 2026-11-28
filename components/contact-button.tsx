"use client"

import type { ReactNode } from "react"
import { openContactModal } from "@/components/contact-modal"

/** Opens the contact modal; lets server components place a contact CTA. */
export function ContactButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" onClick={openContactModal} className={className}>
      {children}
    </button>
  )
}
