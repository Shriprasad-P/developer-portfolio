import { ArrowUpRight } from "lucide-react"
import { projects } from "@/lib/portfolio-data"
import { ScrollScene } from "@/components/scroll-scene"

export function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="chapter pb-0 md:pb-0">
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
              Scroll through each one.
            </p>
          </div>
        </header>
      </div>

      {projects.map((project, index) => {
        if (!project.media) return null
        // Alternate the text side so four scenes in a row keep a rhythm.
        const side = index % 2 === 0 ? "left" : "right"
        const place = side === "left" ? "scrub:left-10" : "scrub:right-10"
        const scrub = project.media.base.replace("/media/", "/media/scrub/")
        const titleId = `${project.slug}-title`

        return (
          <ScrollScene
            key={project.slug}
            scrub={scrub}
            loop={project.media.base}
            height="300vh"
            scrimSide={side}
            labelledBy={titleId}
            className="border-t border-rule"
          >
            <div className={`beat ${place} scrub:bottom-[13vh] scrub:max-w-xl`} data-from="0" data-to="0.48">
              <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.12em]">
                <span className="text-signal">P/{String(index + 1).padStart(2, "0")}</span>
                <span className="text-paper-muted">{project.eyebrow}</span>
              </p>
              <h3 id={titleId} className="mt-4 text-[clamp(3rem,6vw,5.5rem)] leading-[0.92] text-paper">
                {project.title}
              </h3>
              <p className="mt-5 text-lg leading-relaxed text-paper-muted">{project.description}</p>
              <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`${project.title} stack`}>
                {project.technologies.map((technology) => (
                  <li key={technology} className="chip bg-ink/60">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`beat ${place} scrub:top-1/2 scrub:max-w-xl scrub:-translate-y-1/2 scrub:border scrub:border-rule scrub:bg-ink/80 scrub:p-7 scrub:backdrop-blur-md`}
              data-from="0.52"
              data-to="1"
            >
              <p className="mono-label">How it&apos;s built — {project.media.caption.toLowerCase()}</p>
              <ul className="mt-5 grid gap-4 border-l border-rule pl-5">
                {project.engineering.map((item) => (
                  <li key={item} className="text-[1.05rem] leading-relaxed text-paper">
                    {item}
                  </li>
                ))}
              </ul>
              {project.reliability && (
                <p className="mt-5 text-[0.95rem] leading-relaxed text-paper-muted">
                  <span className="mono-label mr-2 text-sage">Reliability</span>
                  {project.reliability}
                </p>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="text-link mt-4"
                aria-label={`View ${project.title} source on GitHub`}
              >
                View source <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </ScrollScene>
        )
      })}
    </section>
  )
}
