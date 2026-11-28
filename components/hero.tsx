import { ArrowDownRight, Github, Linkedin } from "lucide-react"
import { certifications, mergedContributions, profile, projects } from "@/lib/portfolio-data"
import { ContactButton } from "@/components/contact-button"

// Proof first: every figure here is derived from portfolio data, not typed by hand.
const proof = [
  { value: String(mergedContributions.length).padStart(2, "0"), label: "Merged upstream PRs" },
  { value: String(projects.length).padStart(2, "0"), label: "Systems shipped" },
  { value: "ICICTA '26", label: "Research contribution" },
  { value: String(certifications.length).padStart(2, "0"), label: "Credentials" },
]

/** Hero copy over the opening shot of the scroll film (the blue filament sphere). */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-28">
      {/* Left-side scrim keeps the headline crisp over the film's sphere. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/0.85)_0%,rgb(0_0_0/0.55)_38%,rgb(0_0_0/0)_65%)]"
      />

      <div className="shell relative pb-12 md:pb-16">
        <div className="reveal max-w-2xl">
          <p className="chapter-label">
            <b>01</b> Introduction
          </p>
          <h1 id="hero-title" className="mt-6 text-[clamp(3.25rem,8vw,7.5rem)] leading-[0.9] tracking-[-0.035em] text-paper">
            AI systems
            <br />
            you can <em className="text-signal">verify.</em>
          </h1>
          <p className="mt-7 font-mono text-xs uppercase tracking-[0.14em] text-paper">Shriprasad Patil — AI-native software engineer</p>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-paper-muted">
            I build agentic systems, AI-powered products, research tools, and production-grade developer infrastructure —
            designed to be checked, not just demoed.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-signal">
              View work <ArrowDownRight size={16} aria-hidden="true" />
            </a>
            <ContactButton className="btn btn-ghost">Get in touch</ContactButton>
            <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub profile">
              <Github size={17} aria-hidden="true" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn profile">
              <Linkedin size={17} aria-hidden="true" />
            </a>
            <a href={profile.huggingFace} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Hugging Face profile">
              HF
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-rule bg-ink/60">
        <dl data-stagger className="shell grid grid-cols-2 lg:grid-cols-4">
          {proof.map((item, index) => (
            <div
              key={item.label}
              className={`py-6 pr-4 ${index % 2 === 1 ? "border-l border-rule pl-4 lg:pl-6" : ""} ${index === 2 ? "border-t border-rule lg:border-l lg:border-t-0 lg:pl-6" : ""} ${index === 3 ? "border-t border-rule lg:border-t-0" : ""}`}
            >
              <dt className="mono-label">{item.label}</dt>
              <dd className="mt-2 font-display text-4xl leading-none text-paper md:text-5xl">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
