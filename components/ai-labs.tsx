import { ArrowUpRight, FlaskConical } from "lucide-react"
import { aiLab } from "@/lib/portfolio-data"
import { AgentPipeline } from "@/components/agent-pipeline"

export function AILabs() {
  return (
    <section id="ai-labs" aria-labelledby="ai-labs-title" className="content-section border-t border-white/10">
      <div className="section-intro">
        <p className="section-kicker">03 — EXPERIMENTAL WORK</p>
        <h2 id="ai-labs-title" className="section-title">AI <em>Labs</em></h2>
      </div>
      <article className="lab-card">
        <FlaskConical className="text-[#86a8ff]" aria-hidden="true" size={28} />
        <h3 className="mt-6 text-2xl font-light md:text-3xl">{aiLab.title}</h3>
        <p className="mt-4 max-w-3xl leading-7 text-white/75">{aiLab.description}</p>
        <div className="mt-8">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-white/60">Pipeline</p>
          <AgentPipeline steps={aiLab.architecture} label={`${aiLab.title} pipeline stages, in order`} />
        </div>
        <div className="mt-8 flex flex-wrap gap-2">{aiLab.technologies.map((technology) => <span className="tech-chip" key={technology}>{technology}</span>)}</div>
        <p className="mt-6 max-w-3xl text-sm leading-6 text-white/60">Verified local tooling includes model warmup, image resizing/compression, and cached HTTP sessions. The Bonsai and MLX serving adapters remain experimental rather than production claims.</p>
        <a className="project-link mt-7" href={aiLab.github} target="_blank" rel="noreferrer">View source <ArrowUpRight size={17} aria-hidden="true" /></a>
      </article>
    </section>
  )
}
