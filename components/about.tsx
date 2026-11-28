const principles = [
  "Grounded AI systems.",
  "Useful developer infrastructure.",
  "Research tools with evidence.",
  "Interfaces that respect attention.",
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="chapter">
      <div className="shell">
        <header className="chapter-head reveal">
          <p className="chapter-label">
            <b>07</b> Biography
          </p>
          <h2 id="about-title" className="chapter-title">
            Built with care for the <em>real world.</em>
          </h2>
        </header>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="reveal space-y-6 text-lg leading-relaxed text-paper-muted lg:col-span-6 lg:col-start-3">
            <p>
              I&apos;m an MCA student and AI-focused software engineer building agentic systems, research tools, and full-stack
              products. My work spans LLM agents, retrieval systems, FastAPI/Next.js applications, computer vision, developer
              infrastructure, and applied AI research.
            </p>
            <p>
              I care about systems that are <span className="text-paper">verifiable, secure, and useful beyond a demo</span>—whether
              that means preserving evidence, constraining an autonomous workflow, or making information easier to access.
            </p>
          </div>

          <div className="reveal lg:col-span-4">
            <p className="mono-label mb-3">Working principles</p>
            <ol data-stagger className="border-b border-rule">
              {principles.map((principle, index) => (
                <li key={principle} className="flex items-baseline gap-4 border-t border-rule py-4">
                  <span className="font-mono text-xs text-signal">{String(index + 1).padStart(2, "0")}</span>
                  <span className="font-display text-2xl leading-tight text-paper">{principle}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
