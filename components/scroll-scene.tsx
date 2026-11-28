"use client"

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { LoopVideo } from "@/components/loop-video"

type ScrollSceneProps = {
  id?: string
  labelledBy?: string
  /** All-keyframe clip for scrubbing, without extension: "/media/scrub/paperlens" → .mp4 + -poster.jpg */
  scrub: string
  /** Seamless loop used in the stacked fallback: "/media/paperlens" → .webm/.mp4 + -poster.jpg */
  loop: string
  /** Scroll length of the pinned scene, e.g. "300vh". */
  height?: string
  /** Which side the legibility scrim darkens. */
  scrimSide?: "left" | "right"
  /** Hero: start loading immediately. */
  eager?: boolean
  className?: string
  /** Beats: elements with class "beat" and data-from / data-to (0–1). Optional data-on-from steps. */
  children: ReactNode
}

const FADE = 0.06

/**
 * Apple-style pinned scene: scroll position scrubs a paused video and fades text beats in and out.
 * Technique per the reference guide — all-keyframe MP4, currentTime eased toward the scroll target in a
 * requestAnimationFrame loop (never set directly in the scroll handler), loop only runs while on screen.
 */
export function ScrollScene({
  id,
  labelledBy,
  scrub,
  loop,
  height = "300vh",
  scrimSide = "left",
  eager = false,
  className = "",
  children,
}: ScrollSceneProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [mode, setMode] = useState<"pending" | "scrub" | "flow">("pending")
  const [shouldLoad, setShouldLoad] = useState(eager)

  // Mode was decided before paint by the inline script in layout.tsx.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading a pre-paint DOM flag once on mount
    setMode(document.documentElement.classList.contains("scrub-ok") ? "scrub" : "flow")
  }, [])

  // Start fetching the scrub clip well before the scene arrives.
  useEffect(() => {
    if (mode !== "scrub" || shouldLoad) return
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: "150% 0px" },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [mode, shouldLoad])

  // The scrub loop.
  useEffect(() => {
    if (mode !== "scrub") return
    const section = sectionRef.current
    if (!section) return

    const beats = Array.from(section.querySelectorAll<HTMLElement>(".beat")).map((element) => ({
      element,
      from: Number(element.dataset.from ?? 0),
      to: Number(element.dataset.to ?? 1),
    }))
    const steps = Array.from(section.querySelectorAll<HTMLElement>("[data-on-from]")).map((element) => ({
      element,
      from: Number(element.dataset.onFrom),
    }))

    let current = 0
    let frame = 0
    let running = false

    const progress = () => {
      const rect = section.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      return total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0
    }

    const paint = (p: number) => {
      section.style.setProperty("--p", p.toFixed(4))
      for (const beat of beats) {
        const fadeIn = beat.from <= 0 ? 1 : Math.min(Math.max((p - beat.from) / FADE, 0), 1)
        const fadeOut = beat.to >= 1 ? 1 : Math.min(Math.max((beat.to - p) / FADE, 0), 1)
        const opacity = Math.min(fadeIn, fadeOut)
        beat.element.style.opacity = opacity.toFixed(3)
        beat.element.style.transform = `translateY(${((1 - opacity) * 18).toFixed(1)}px)`
        beat.element.style.pointerEvents = opacity > 0.5 ? "auto" : "none"
      }
      for (const step of steps) step.element.classList.toggle("is-on", p >= step.from)

      const video = videoRef.current
      if (video && Number.isFinite(video.duration) && video.duration > 0) {
        const time = p * (video.duration - 0.05)
        if (Math.abs(video.currentTime - time) > 0.02) video.currentTime = time
      }
    }

    const tick = () => {
      const target = progress()
      current += (target - current) * 0.14
      if (Math.abs(target - current) < 0.0004) current = target
      paint(current)
      frame = running ? requestAnimationFrame(tick) : 0
    }

    const start = () => {
      if (running) return
      running = true
      current = progress()
      frame = requestAnimationFrame(tick)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), {
      rootMargin: "50px 0px",
    })
    observer.observe(section)
    paint(progress())

    // Keyboard users: focusing a link in a faded beat scrolls the scene to where that beat is shown.
    const onFocusIn = (event: FocusEvent) => {
      const beat = (event.target as HTMLElement).closest<HTMLElement>(".beat")
      if (!beat) return
      const from = Number(beat.dataset.from ?? 0)
      const to = Number(beat.dataset.to ?? 1)
      const p = progress()
      if (p >= from + FADE && p <= to - FADE) return
      const mid = from <= 0 ? 0 : Math.min((from + to) / 2, 0.98)
      const top = section.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: top + mid * (section.offsetHeight - window.innerHeight), behavior: "instant" as ScrollBehavior })
    }
    section.addEventListener("focusin", onFocusIn)

    return () => {
      stop()
      observer.disconnect()
      section.removeEventListener("focusin", onFocusIn)
    }
  }, [mode])

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={labelledBy}
      className={`scene ${className}`}
      style={{ "--scene-h": height } as CSSProperties}
    >
      <div className="scene-stage">
        <div className="scene-media" aria-hidden="true">
          {mode === "flow" ? (
            <LoopVideo base={loop} eager={eager} />
          ) : mode === "scrub" && shouldLoad ? (
            <video ref={videoRef} src={`${scrub}.mp4`} poster={`${scrub}-poster.jpg`} muted playsInline preload="auto" tabIndex={-1} disablePictureInPicture />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- plain poster frame until the clip is chosen
            <img src={`${scrub}-poster.jpg`} alt="" decoding="async" fetchPriority={eager ? "high" : "low"} />
          )}
          <div className="scene-scrim" data-side={scrimSide} />
        </div>
        <div className="scene-beats shell">{children}</div>
      </div>
    </section>
  )
}
