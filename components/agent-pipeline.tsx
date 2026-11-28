"use client"

import { useEffect, useRef, useState } from "react"

type AgentPipelineProps = {
  steps: string[]
  label: string
}

/**
 * Animated architecture strip: a signal travels through each stage of the
 * pipeline in order, so the motion explains the data flow instead of decorating it.
 * Pauses when offscreen and renders a static, fully readable list under
 * prefers-reduced-motion (handled in globals.css).
 */
export function AgentPipeline({ steps, label }: AgentPipelineProps) {
  const listRef = useRef<HTMLOListElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = listRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.35 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <ol
      ref={listRef}
      aria-label={label}
      data-running={isVisible}
      className="agent-pipeline"
      style={{ ["--pipeline-steps" as string]: steps.length }}
    >
      {steps.map((step, index) => (
        <li key={step} className="agent-pipeline-item" style={{ ["--step" as string]: index }}>
          <span className="agent-pipeline-node">
            <span className="agent-pipeline-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            {step}
          </span>
          {index < steps.length - 1 && (
            <span className="agent-pipeline-link" aria-hidden="true">
              <span className="agent-pipeline-signal" />
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}
