"use client"

import { useEffect, useRef } from "react"

/**
 * "Verified Signal" hero loop (generated with Veo, cropped square, crossfaded to loop seamlessly).
 * The poster is the first frame, so the still and the video line up exactly.
 * Plays only while on screen, and never under prefers-reduced-motion — the poster stays instead.
 */
export function HeroLoop() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let isOnScreen = false

    const sync = () => {
      if (isOnScreen && !reducedMotion.matches && !document.hidden) {
        video.play().catch(() => undefined)
      } else {
        video.pause()
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      isOnScreen = entry.isIntersecting
      sync()
    })
    observer.observe(video)
    reducedMotion.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)

    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      className="h-full w-full object-cover"
      poster="/hero-loop-poster.jpg"
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    >
      <source src="/hero-loop.webm" type="video/webm" />
      <source src="/hero-loop.mp4" type="video/mp4" />
    </video>
  )
}
