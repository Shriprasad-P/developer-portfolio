"use client"

import { useEffect, useState, type MouseEvent } from "react"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import { usePathname, useRouter } from "next/navigation"
import { VisitorCounter } from "@/components/visitor-counter"

const navLinks = [
  { label: "Work", href: "#work", number: "02" },
  { label: "Labs", href: "#ai-labs", number: "03" },
  { label: "Open source", href: "#open-source", number: "04" },
  { label: "Research", href: "#research", number: "05" },
  { label: "About", href: "#about", number: "07" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState<string | null>(null)
  const router = useRouter()
  const pathname = usePathname()

  // Reading progress: a hairline that fills as the page is read.
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.3 })

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Scrollspy: mark the section currently crossing the upper third of the viewport.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((section): section is HTMLElement => section !== null)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`)
        })
      },
      { rootMargin: "-30% 0px -65% 0px" },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false)
    }
    window.addEventListener("keydown", handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKey)
    }
  }, [isMenuOpen])

  const navigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()
    setIsMenuOpen(false)
    if (pathname !== "/") {
      router.push("/" + href)
      return
    }
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
    history.replaceState(null, "", href)
  }

  const openContact = () => {
    setIsMenuOpen(false)
    window.dispatchEvent(new Event("portfolio:open-contact"))
  }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-signal focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${isScrolled ? "border-b border-rule bg-ink/85 backdrop-blur-md" : "border-b border-transparent"}`}
      >
        <motion.div aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-signal" style={{ scaleX: progress }} />
        <nav aria-label="Primary" className="shell flex h-16 items-center justify-between gap-6">
          <a
            href="#"
            onClick={(event) => {
              event.preventDefault()
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
            className="flex min-h-11 items-center gap-2.5 whitespace-nowrap font-mono text-xs uppercase tracking-[0.14em] text-paper"
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-signal" />
            Shriprasad Patil
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(event) => navigate(event, link.href)}
                  aria-current={activeHref === link.href ? "location" : undefined}
                  className={`relative inline-flex min-h-11 items-center px-3 font-mono text-xs uppercase tracking-[0.1em] transition-colors duration-200 hover:text-paper ${activeHref === link.href ? "text-paper" : "text-paper-muted"}`}
                >
                  {link.label}
                  {activeHref === link.href && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-2 h-px bg-signal"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <VisitorCounter />
            <button type="button" onClick={openContact} className="btn btn-ghost hidden sm:inline-flex">
              Contact
            </button>
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="relative flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <motion.span animate={isMenuOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }} className="h-px w-6 bg-paper" />
              <motion.span animate={isMenuOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }} className="h-px w-6 bg-paper" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-ink lg:hidden"
          >
            <nav aria-label="Mobile" className="shell flex h-full flex-col justify-center gap-2 pt-16">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => navigate(event, link.href)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.25 }}
                  className="flex items-baseline gap-4 border-b border-rule py-4 font-display text-4xl text-paper"
                >
                  <span className="font-mono text-xs text-signal">{link.number}</span>
                  {link.label}
                </motion.a>
              ))}
              <button type="button" onClick={openContact} className="btn btn-signal mt-8 self-start">
                Start a conversation
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
