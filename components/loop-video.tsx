"use client"

import { useEffect, useRef } from "react"

type LoopVideoProps = {
  /** Path without extension, e.g. "/media/paperlens" → .mp4 and -poster.jpg */
  base: string
  className?: string
  /** Hero only: fetch metadata up front. Everything else waits until it is near the viewport. */
  eager?: boolean
}

/**
 * Silent, seamless loop clip (Veo-generated, cropped, crossfaded end-to-start).
 * - Poster (the first frame) shows until playback, so still and video line up exactly.
 * - Downloads only when scrolled near, plays only while on screen and the tab is visible.
 * - Never plays under prefers-reduced-motion — the poster stays instead.
 */
export function LoopVideo({ base, className = "h-full w-full object-cover", eager = false }: LoopVideoProps) {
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

    // Start buffering a little before the clip scrolls in, so it is ready when seen.
    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && video.preload !== "auto" && !reducedMotion.matches) {
          video.preload = "auto"
          preloadObserver.disconnect()
        }
      },
      { rootMargin: "400px 0px" },
    )
    const playObserver = new IntersectionObserver(
      ([entry]) => {
        isOnScreen = entry.isIntersecting
        sync()
      },
      { threshold: 0.2 },
    )

    preloadObserver.observe(video)
    playObserver.observe(video)
    reducedMotion.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)

    return () => {
      preloadObserver.disconnect()
      playObserver.disconnect()
      reducedMotion.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      className={className}
      poster={`${base}-poster.jpg`}
      muted
      loop
      playsInline
      preload={eager ? "metadata" : "none"}
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    >
      {/* H.264 MP4 only: at 1080p it came out smaller than VP9 WebM for these clips, and plays everywhere. */}
      <source src={`${base}.mp4`} type="video/mp4" />
    </video>
  )
}
