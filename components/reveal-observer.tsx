"use client"

import { useEffect } from "react"

const TARGETS = ".reveal, .chapter, [data-stagger]"

/**
 * Drives scroll-in motion for the whole page:
 * - `.reveal` blocks fade up, `.chapter` rules draw in, `[data-stagger]` lists cascade.
 * Progressive enhancement: everything is visible until this runs, and nothing is hidden
 * when the visitor prefers reduced motion.
 */
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const root = document.documentElement
    const elements = Array.from(document.querySelectorAll<HTMLElement>(TARGETS))

    // Give each child of a staggered list its position, capped so long lists don't drag.
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((list) => {
      Array.from(list.children).forEach((child, index) => {
        ;(child as HTMLElement).style.setProperty("--i", String(Math.min(index, 10)))
      })
    })

    // Anything already on screen stays visible, so nothing blinks out on load.
    const viewportBottom = window.innerHeight
    elements.forEach((element) => {
      if (element.getBoundingClientRect().top < viewportBottom * 0.9) element.classList.add("is-visible")
    })
    root.classList.add("js-motion")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    )

    elements.forEach((element) => {
      if (!element.classList.contains("is-visible")) observer.observe(element)
    })

    return () => {
      observer.disconnect()
      root.classList.remove("js-motion")
    }
  }, [])

  return null
}
