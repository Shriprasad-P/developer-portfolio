"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Play } from "lucide-react"
import type { ProjectVideo } from "@/lib/portfolio-data"

/** Only one demo plays at a time. */
let playing: HTMLVideoElement | null = null

export function DemoVideo({ title, video }: { title: string; video: ProjectVideo }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [showCover, setShowCover] = useState(true)

  // Pause once most of the video has scrolled out of view.
  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        const detached = document.fullscreenElement === element || document.pictureInPictureElement === element
        if (entry.intersectionRatio < 0.4 && !element.paused && !detached) element.pause()
      },
      { threshold: [0, 0.4] },
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
      if (playing === element) playing = null
    }
  }, [])

  const start = () => {
    const element = ref.current
    if (!element) return
    setStarted(true)
    element.focus({ preventScroll: true })
    // The native controls stay available if the browser refuses to play.
    element.play().catch(() => setShowCover(false))
  }

  const handlePlay = (element: HTMLVideoElement) => {
    if (playing && playing !== element) playing.pause()
    playing = element
  }

  return (
    <div className="relative aspect-video w-full bg-black">
      <video
        ref={ref}
        controls={started}
        playsInline
        preload="none"
        tabIndex={started ? 0 : -1}
        width={1920}
        height={1080}
        aria-label={`${title} demo video`}
        onPlay={(event) => handlePlay(event.currentTarget)}
        onPlaying={() => setShowCover(false)}
        className="h-full w-full"
      >
        <source src={video.srcSmall} type="video/mp4" media="(max-width: 767px)" />
        <source src={video.src} type="video/mp4" />
        <track src={video.captions} kind="captions" srcLang="en" label="English" />
        Your browser cannot play this video. <a href={video.src}>Download it instead.</a>
      </video>

      {showCover && (
        <Image
          src={video.poster}
          alt=""
          fill
          loading="lazy"
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="pointer-events-none object-cover"
        />
      )}

      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label={`Play the ${title} demo, ${video.length}`}
          className="group/play absolute inset-0 flex cursor-pointer items-center justify-center bg-black/25 transition-colors hover:bg-black/10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#86a8ff] motion-reduce:transition-none"
        >
          <span className="flex size-16 items-center justify-center rounded-full border border-white/30 bg-black/80 text-white transition-transform group-hover/play:scale-105 motion-reduce:transition-none md:size-20">
            <Play aria-hidden="true" size={26} className="ml-1 fill-current" />
          </span>
        </button>
      )}
    </div>
  )
}
