"use client"

import { useEffect, useRef, useState } from "react"

/**
 * One continuous Veo take fixed behind the whole page (Apple-style scroll film).
 * - Desktop (fine pointer, ≥900px, motion allowed — decided pre-paint in layout.tsx): the paused video is
 *   scrubbed by whole-page scroll progress; currentTime is eased toward the target in a rAF loop.
 * - Touch: an ambient crossfaded loop. Reduced motion: the still poster.
 * - Writes --film-dim so the film is bright behind the hero and dimmed behind reading sections.
 */
export function ScrollFilm() {
  const rootRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [mode, setMode] = useState<"pending" | "scrub" | "loop" | "still">("pending")
  // Portrait screens only ever show the film's centre slice, so they get a pre-cropped, pre-upscaled loop.
  const [portrait, setPortrait] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading pre-paint DOM/media state once on mount
    setMode(reduced ? "still" : document.documentElement.classList.contains("scrub-ok") ? "scrub" : "loop")
    setPortrait(window.matchMedia("(orientation: portrait)").matches)
  }, [])

  const poster = portrait ? "/media/film-poster-portrait.jpg" : "/media/film-poster.jpg"

  // Dim the film as the visitor leaves the hero, so body copy always sits on a dark field.
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    let frame = 0
    const update = () => {
      frame = 0
      const t = Math.min(Math.max(window.scrollY / (window.innerHeight * 0.75), 0), 1)
      // Phones: copy spans the full width over the film, so start darker there.
      const base = window.innerWidth < 900 ? 0.55 : 0.18
      root.style.setProperty("--film-dim", (base + t * (0.72 - base)).toFixed(3))
      // Over the hero the sphere sits right of the headline; it slides back to centre as you scroll in.
      root.style.setProperty("--film-shift", (1 - t).toFixed(3))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  // Scrub: whole-page progress drives the film.
  useEffect(() => {
    if (mode !== "scrub") return
    const video = videoRef.current
    if (!video) return

    let current = 0
    let frame = 0
    const target = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      return max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0
    }
    const tick = () => {
      const goal = target()
      current += (goal - current) * 0.12
      if (Math.abs(goal - current) < 0.0003) current = goal
      if (Number.isFinite(video.duration) && video.duration > 0) {
        const time = current * (video.duration - 0.05)
        if (Math.abs(video.currentTime - time) > 0.02) video.currentTime = time
      }
      frame = document.hidden ? 0 : requestAnimationFrame(tick)
    }
    const resume = () => {
      if (!document.hidden && !frame) frame = requestAnimationFrame(tick)
    }
    current = target()
    frame = requestAnimationFrame(tick)
    document.addEventListener("visibilitychange", resume)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("visibilitychange", resume)
    }
  }, [mode])

  // Loop: play only while the tab is visible.
  useEffect(() => {
    if (mode !== "loop") return
    const video = videoRef.current
    if (!video) return
    const sync = () => (document.hidden ? video.pause() : video.play().catch(() => undefined))
    sync()
    document.addEventListener("visibilitychange", sync)
    return () => document.removeEventListener("visibilitychange", sync)
  }, [mode])

  return (
    <div ref={rootRef} className="film" aria-hidden="true">
      {mode === "scrub" ? (
        // 2560x1440, upscaled offline with lanczos + light sharpening: a Retina screen stretches it ~1.35x
        // instead of stretching the 1080p source ~1.8x with the browser's soft filter.
        <video ref={videoRef} src="/media/film.mp4" poster="/media/film-poster.jpg" muted playsInline preload="auto" tabIndex={-1} disablePictureInPicture />
      ) : mode === "loop" ? (
        <video
          ref={videoRef}
          key={portrait ? "portrait" : "landscape"}
          src={portrait ? "/media/film-loop-portrait.mp4" : "/media/film-loop.mp4"}
          poster={poster}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          tabIndex={-1}
          disablePictureInPicture
        />
      ) : (
        <picture>
          <source media="(orientation: portrait)" srcSet="/media/film-poster-portrait.jpg" />
          {/* Static poster frame (pending / reduced motion). */}
          <img src="/media/film-poster.jpg" alt="" decoding="async" fetchPriority="high" />
        </picture>
      )}
      <div className="film-dim" />
    </div>
  )
}
