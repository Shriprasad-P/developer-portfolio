import { ArrowDownRight, Github, Linkedin } from "lucide-react"
import { certifications, mergedContributions, profile, projects } from "@/lib/portfolio-data"
import { ScrollScene } from "@/components/scroll-scene"
import { ContactButton } from "@/components/contact-button"

// Proof first: every figure here is derived from portfolio data, not typed by hand.
const proof = [
  { value: String(mergedContributions.length).padStart(2, "0"), label: "Merged upstream PRs" },
  { value: String(projects.length).padStart(2, "0"), label: "Systems shipped" },
  { value: "ICICTA '26", label: "Research contribution" },
  { value: String(certifications.length).padStart(2, "0"), label: "Credentials" },
]

const principles = ["Grounded AI systems.", "Useful developer infrastructure.", "Research tools with evidence.", "Interfaces that respect attention."]

/**
 * Scene 01 — the sphere is scrubbed by scroll while three beats play:
 * introduction → working principles → proof. The sphere starts offset right and glides to centre.
 */
export function Hero() {
  return (
    <ScrollScene
      scrub="/media/scrub/hero"
      loop="/media/hero"
      height="340vh"
      eager
      labelledBy="hero-title"
      className="hero-scene pt-16 scrub:pt-0"
    >
      <div className="beat scrub:bottom-[14vh] scrub:left-10 scrub:max-w-2xl" data-from="0" data-to="0.3">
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

      <div
        className="scroll-cue beat scrub:bottom-8 scrub:left-1/2 scrub:-ml-6 flex-col items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-paper-faint"
        data-from="0"
        data-to="0.1"
        aria-hidden="true"
      >
        <span>Scroll</span>
        <span className="h-8 w-px bg-paper-faint" />
      </div>

      <div className="beat scrub:left-10 scrub:top-1/2 scrub:max-w-xl scrub:-translate-y-1/2" data-from="0.34" data-to="0.64">
        <p className="mono-label">Working principles</p>
        <ol className="mt-5">
          {principles.map((principle, index) => (
            <li key={principle} className="flex items-baseline gap-4 border-t border-rule py-3 last:border-b">
              <span className="font-mono text-xs text-signal">{String(index + 1).padStart(2, "0")}</span>
              <span className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-tight text-paper">{principle}</span>
            </li>
          ))}
        </ol>
      </div>

      <div
        className="beat scrub:bottom-[8vh] scrub:left-10 scrub:right-10 scrub:border scrub:border-rule scrub:bg-ink/80 scrub:px-8 scrub:pt-6 scrub:backdrop-blur-md"
        data-from="0.7"
        data-to="1"
      >
        <p className="mono-label">The record so far</p>
        <dl className="mt-4 grid grid-cols-2 border-t border-rule lg:grid-cols-4">
          {proof.map((item) => (
            <div key={item.label} className="border-b border-rule py-5 pr-4 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
              <dt className="mono-label">{item.label}</dt>
              <dd className="mt-2 font-display text-5xl leading-none text-paper md:text-6xl">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </ScrollScene>
  )
}
