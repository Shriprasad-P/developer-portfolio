import { ArrowUpRight } from "lucide-react"
import { aiLab } from "@/lib/portfolio-data"
import { ScrollScene } from "@/components/scroll-scene"

/**
 * Scene 03 — the critic/repair clip is scrubbed by scroll, and the pipeline stages light up in order
 * as the visitor scrolls, so the motion explains the data flow.
 */
export function AILabs() {
  const steps = aiLab.architecture
  // Stages switch on evenly across 0.40 → 0.88 of the scene.
  const stepAt = (index: number) => (0.4 + (index * 0.48) / Math.max(steps.length - 1, 1)).toFixed(3)

  return (
    <section id="ai-labs" aria-labelledby="ai-labs-title" className="chapter pb-0 md:pb-0">
      <div className="shell">
        <header className="chapter-head reveal">
          <p className="chapter-label">
            <b>03</b> Experimental work
          </p>
          <h2 id="ai-labs-title" className="chapter-title">
            AI <em>labs</em>
          </h2>
        </header>
      </div>

      <ScrollScene scrub="/media/scrub/labs" loop="/media/labs" height="300vh" scrimSide="left" className="border-t border-rule">
        <div className="beat scrub:bottom-[13vh] scrub:left-10 scrub:max-w-xl" data-from="0" data-to="0.34">
          <p className="mono-label">Experiment · local inference</p>
          <h3 className="mt-3 text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-paper">{aiLab.title}</h3>
          <p className="mt-5 text-lg leading-relaxed text-paper-muted">{aiLab.description}</p>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
            {aiLab.technologies.map((technology) => (
              <li key={technology} className="chip bg-ink/60">
                {technology}
              </li>
            ))}
          </ul>
        </div>

        <div className="beat scrub:bottom-[11vh] scrub:left-10 scrub:right-10" data-from="0.36" data-to="1">
          <p className="mono-label">Pipeline — scroll to run it</p>
          <ol className="mt-4 flex flex-wrap items-center gap-2" aria-label={`${aiLab.title} pipeline stages, in order`}>
            {steps.map((step, index) => (
              <li key={step} className="flex items-center gap-2">
                <span className="pipe-step" data-on-from={stepAt(index)}>
                  <b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b>
                  {step}
                </span>
                {index < steps.length - 1 && (
                  <span aria-hidden="true" className="h-px w-6 bg-rule-strong" />
                )}
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2">
            <p className="max-w-2xl text-sm leading-relaxed text-paper-muted">
              Verified local tooling includes model warmup, image resizing/compression, and cached HTTP sessions. The Bonsai
              and MLX serving adapters remain experimental rather than production claims.
            </p>
            <a className="text-link" href={aiLab.github} target="_blank" rel="noreferrer">
              View source <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </ScrollScene>
    </section>
  )
}
