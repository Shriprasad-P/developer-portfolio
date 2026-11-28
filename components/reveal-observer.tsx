"use client"

import { useEffect } from "react"

/**
 * Fades `.reveal` elements in as they enter the viewport.
 * Progressive enhancement: content is fully visible until this runs, and nothing is
 * hidden when the visitor prefers reduced motion.
 */
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const root = document.documentElement
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"))
    const viewportBottom = window.innerHeight

    // Anything already on screen stays visible, so nothing blinks out on load.
    elements.forEach((element) => {
      if (element.getBoundingClientRect().top < viewportBottom) element.classList.add("is-visible")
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
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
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
