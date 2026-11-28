"use client"

import { useEffect, useRef } from "react"

/**
 * Counts a zero-padded number up from 00 (e.g. "04"). Non-numeric values render as-is.
 * Server and no-JS render the final value; reduced motion skips the count.
 * Writes straight to the DOM node, so the animation never re-renders React.
 */
export function CountUp({ value, delay = 600, duration = 900 }: { value: string; delay?: number; duration?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const node = nodeRef.current
    const target = /^\d+$/.test(value) ? Number(value) : null
    if (!node || target === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    const pad = (n: number) => String(n).padStart(value.length, "0")
    node.textContent = pad(0)

    const timeout = window.setTimeout(() => {
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        node.textContent = pad(Math.round(eased * target))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, delay)

    return () => {
      window.clearTimeout(timeout)
      cancelAnimationFrame(frame)
      node.textContent = value
    }
  }, [value, delay, duration])

  return (
    <span ref={nodeRef} className="tabular-nums">
      {value}
    </span>
  )
}
