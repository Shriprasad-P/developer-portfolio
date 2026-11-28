import { ArrowUpRight } from "lucide-react"
import { aiLab } from "@/lib/portfolio-data"
import { AgentPipeline } from "@/components/agent-pipeline"
import { LoopFigure } from "@/components/loop-figure"

export function AILabs() {
  return (
    <section id="ai-labs" aria-labelledby="ai-labs-title" className="chapter">
      <div className="shell">
        <header className="chapter-head reveal">
          <p className="chapter-label">
            <b>03</b> Experimental work
          </p>
          <h2 id="ai-labs-title" className="chapter-title">
            AI <em>labs</em>
          </h2>
        </header>

        <article className="reveal border border-rule bg-ink-raised">
          <div className="grid items-center gap-8 p-6 md:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="mono-label">Experiment · local inference</p>
              <h3 className="mt-3 text-4xl leading-tight text-paper md:text-5xl">{aiLab.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-paper-muted">{aiLab.description}</p>
              <ul data-stagger className="mt-6 flex flex-wrap gap-1.5">
                {aiLab.technologies.map((technology) => (
                  <li key={technology} className="chip">
                    {technology}
                  </li>
                ))}
              </ul>
              <a className="text-link mt-3" href={aiLab.github} target="_blank" rel="noreferrer">
                View source <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <LoopFigure
              base="/media/labs"
              figure={6}
              caption="Critic marks flaws; repair resolves them"
              className="lg:col-span-7"
            />
          </div>

          <div className="border-t border-rule p-6 md:p-10">
            <p className="mono-label mb-5">Pipeline — signal path</p>
            <AgentPipeline steps={aiLab.architecture} label={`${aiLab.title} pipeline stages, in order`} />
          </div>

          <p className="border-t border-rule px-6 py-5 text-sm leading-relaxed text-paper-faint md:px-10">
            Verified local tooling includes model warmup, image resizing/compression, and cached HTTP sessions. The Bonsai and
            MLX serving adapters remain experimental rather than production claims.
          </p>
        </article>
      </div>
    </section>
  )
}
