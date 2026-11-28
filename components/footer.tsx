"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { profile } from "@/lib/portfolio-data"
import { openContactModal } from "@/components/contact-modal"

export function Footer() {
  const [time, setTime] = useState("")

  useEffect(() => {
    const format = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
    const update = () => setTime(format.format(new Date()))
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <footer className="border-t border-rule">
      <div className="shell py-20 md:py-28">
        <div className="reveal">
          <p className="chapter-label">
            <b>09</b> Contact
          </p>
          <h2 className="mt-6 max-w-4xl text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92] tracking-[-0.035em] text-paper">
            Let&apos;s build something <em className="draw-underline text-signal">verifiable.</em>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-paper-muted">
            Have a project, a research question, or an open-source idea? Send a note — it comes straight to me.
          </p>
        </div>
        <div data-stagger className="mt-10 flex flex-wrap gap-3">
          <button type="button" onClick={openContactModal} className="btn btn-signal">
            Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
          </button>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
            LinkedIn
          </a>
          <a href={profile.huggingFace} target="_blank" rel="noreferrer" className="btn btn-ghost">
            Hugging Face
          </a>
        </div>
      </div>

      <div className="border-t border-rule">
        <div className="shell flex flex-col gap-3 py-6 font-mono text-xs uppercase tracking-[0.1em] text-paper-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            Local time <span className="ml-2 tabular-nums text-paper">{time || "--:--:--"}</span>
          </p>
          <p>© {new Date().getFullYear()} Shriprasad Patil</p>
        </div>
      </div>
    </footer>
  )
}
