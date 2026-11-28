import { ArrowUpRight } from "lucide-react"
import { projects } from "@/lib/portfolio-data"
import { LoopFigure } from "@/components/loop-figure"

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
          {projects.map((project, index) => {
            // Alternate sides on desktop so four spreads in a row keep a rhythm.
            const figureFirst = index % 2 === 1
            return (
              <li key={project.slug} className="reveal signal-row group border-t border-rule py-12 md:py-16">
                <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className={`lg:col-span-5 ${figureFirst ? "lg:order-2" : ""}`}>
                    <p className="flex items-baseline justify-between gap-4 font-mono text-xs uppercase tracking-[0.12em]">
                      <span className="text-signal">P/{String(index + 1).padStart(2, "0")}</span>
                      <span className="text-right text-paper-faint">{project.eyebrow}</span>
                    </p>
                    <h3 className="mt-4 text-[clamp(2.25rem,4.2vw,3.5rem)] leading-none text-paper transition-colors duration-300 group-hover:text-signal">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-lg leading-relaxed text-paper-muted">{project.description}</p>

                    <ul data-stagger className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} stack`}>
                      {project.technologies.map((technology) => (
                        <li key={technology} className="chip">
                          {technology}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center gap-x-6">
                      <details className="case-study w-full">
                        <summary>Read case study</summary>
                        <div className="case-study-body mt-4 grid gap-5 border-l border-rule pl-5 text-[0.95rem] leading-relaxed text-paper-muted">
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
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link"
                        aria-label={`View ${project.title} source on GitHub`}
                      >
                        View source <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {project.media && (
                    <LoopFigure
                      base={project.media.base}
                      figure={index + 2}
                      caption={project.media.caption}
                      className={`lg:col-span-7 ${figureFirst ? "lg:order-1" : ""}`}
                    />
                  )}
                </article>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
