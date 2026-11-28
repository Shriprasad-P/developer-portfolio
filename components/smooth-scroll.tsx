"use client"

import { ReactLenis } from "lenis/react"
import { MotionConfig, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export function SmoothScroll({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion()

  // Respect the OS motion setting: native scrolling, and Framer Motion skips transform/layout animation.
  if (prefersReducedMotion) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>
  }

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true }}>
        {children}
      </ReactLenis>
    </MotionConfig>
  )
}
