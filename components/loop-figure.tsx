import { LoopVideo } from "@/components/loop-video"

type LoopFigureProps = {
  base: string
  figure: number
  caption: string
  /** Tailwind aspect class for the plate, e.g. "aspect-video" or "aspect-[21/9]". */
  aspect?: string
  className?: string
}

/** A looping clip presented as a numbered figure plate, matching the hero's Fig. 01. */
export function LoopFigure({ base, figure, caption, aspect = "aspect-video", className = "" }: LoopFigureProps) {
  return (
    <figure className={className}>
      <div className={`relative w-full overflow-hidden border border-rule bg-ink ${aspect}`}>
        <div className="absolute inset-0">
          <LoopVideo base={base} />
        </div>
        <span aria-hidden="true" className="absolute left-3 top-3 h-3 w-3 border-l border-t border-rule-strong" />
        <span aria-hidden="true" className="absolute right-3 top-3 h-3 w-3 border-r border-t border-rule-strong" />
        <span aria-hidden="true" className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-rule-strong" />
        <span aria-hidden="true" className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-rule-strong" />
      </div>
      <figcaption className="mt-3 flex items-start justify-between gap-4 font-mono text-xs uppercase tracking-[0.1em] text-paper-faint">
        <span className="min-w-0 flex-1">
          Fig. {String(figure).padStart(2, "0")} — {caption}
        </span>
        <span className="hidden shrink-0 sm:inline">Illustration</span>
      </figcaption>
    </figure>
  )
}
