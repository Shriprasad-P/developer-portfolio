"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

/**
 * Decorative follower cursor. Only mounts for a fine pointer (mouse/trackpad) with motion allowed,
 * and drives position through motion values so mouse movement never re-renders React.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const dotX = useSpring(x, { stiffness: 500, damping: 28, mass: 0.5 })
  const dotY = useSpring(y, { stiffness: 500, damping: 28, mass: 0.5 })
  const ringX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.8 })
  const ringY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.8 })

  useEffect(() => {
    const query = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)")
    const update = () => setEnabled(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const handleMouseMove = (event: MouseEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setIsVisible(true)
    }
    const handleLeave = () => setIsVisible(false)
    const handleOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      setIsHovering(Boolean(target?.closest("a, button, summary, [data-cursor-hover]")))
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    document.documentElement.addEventListener("mouseleave", handleLeave)
    document.addEventListener("mouseover", handleOver, { passive: true })

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.documentElement.removeEventListener("mouseleave", handleLeave)
      document.removeEventListener("mouseover", handleOver)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-white pointer-events-none z-[10000] mix-blend-difference"
        style={{ x: dotX, y: dotY }}
        animate={{ scale: isHovering ? 0 : 1.6, opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.18 }}
      />
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 -ml-6 -mt-6 h-12 w-12 rounded-full border border-white pointer-events-none z-[10000] mix-blend-difference"
        style={{ x: ringX, y: ringY }}
        animate={{ scale: isHovering ? 1 : 0, opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.22 }}
      />
    </>
  )
}
