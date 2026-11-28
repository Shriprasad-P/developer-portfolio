import { ArrowUpRight } from "lucide-react"
import { projects } from "@/lib/portfolio-data"

export function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="chapter">
      <div className="shell">
        <header className="chapter-head reveal">
          <p className="chapter-label">
            <b>02</b> Selected systems
          </p>
          <div>
            <h2 id="work-title" className="chapter-title">
              Featured <em>work</em>
            </h2>
            <p className="chapter-lede">
              Four systems built around grounded AI, controlled execution, accessible interfaces, and explainable models.
            </p>
          </div>
        </header>

        <ol className="border-b border-rule">
          {projects.map((project, index) => (
            <li key={project.slug} className="reveal signal-row group border-t border-rule py-10 md:py-14">
              <article className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-paper-faint lg:col-span-2">
                  <span className="text-signal">P/{String(index + 1).padStart(2, "0")}</span>
                </p>

                <div className="lg:col-span-7">
                  <h3 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-none text-paper transition-colors duration-300 group-hover:text-signal">
                    {project.title}
                  </h3>
                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper-muted">{project.description}</p>

                  <details className="case-study mt-6">
                    <summary>Read case study</summary>
                    <div className="case-study-body mt-5 grid max-w-2xl gap-6 border-l border-rule pl-5 text-[0.95rem] leading-relaxed text-paper-muted">
                      <div>
                        <h4>Problem</h4>
                        <p>{project.problem}</p>
                      </div>
                      <div>
                        <h4>Architecture &amp; engineering</h4>
                        <ul className="list-disc space-y-2 pl-5 marker:text-signal">
                          {project.engineering.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      {project.reliability && (
                        <div>
                          <h4>Reliability / security</h4>
                          <p>{project.reliability}</p>
                        </div>
                      )}
                    </div>
                  </details>
                </div>

                <aside className="flex flex-col gap-5 lg:col-span-3" aria-label={`${project.title} details`}>
                  <div>
                    <p className="mono-label">Category</p>
                    <p className="mt-1.5 text-paper">{project.eyebrow}</p>
                  </div>
                  <div>
                    <p className="mono-label">Stack</p>
                    <ul data-stagger className="mt-2 flex flex-wrap gap-1.5">
                      {project.technologies.map((technology) => (
                        <li key={technology} className="chip">
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a href={project.github} target="_blank" rel="noreferrer" className="text-link self-start" aria-label={`View ${project.title} source on GitHub`}>
                    View source <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </aside>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
