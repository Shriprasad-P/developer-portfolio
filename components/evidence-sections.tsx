import { ArrowUpRight } from "lucide-react"
import {
  activeContributions,
  certifications,
  collaborativeContribution,
  mergedContributions,
  priorContribution,
  type Contribution,
} from "@/lib/portfolio-data"
import { LoopFigure } from "@/components/loop-figure"

const statusStyle: Record<Contribution["status"], { className: string; label: string }> = {
  Merged: { className: "status-merged", label: "Merged" },
  "Merged collaborative contribution": { className: "status-merged", label: "Merged · collab" },
  Open: { className: "status-open", label: "Open" },
  "Closed — Not Merged": { className: "status-closed", label: "Closed" },
}

function LedgerRow({ contribution }: { contribution: Contribution }) {
  const status = statusStyle[contribution.status]
  return (
    <li>
      <a href={contribution.url} target="_blank" rel="noreferrer" className="ledger-row group">
        <span className="text-paper">{contribution.ecosystem}</span>
        <span className="font-mono text-xs text-paper-faint">{contribution.pullRequest}</span>
        <span className="text-[0.95rem] text-paper-muted">{contribution.title ?? "Pull request under review"}</span>
        <span className="flex items-center gap-3">
          <span className={`status ${status.className}`}>{status.label}</span>
          <ArrowUpRight size={15} aria-hidden="true" className="text-paper-faint transition-colors group-hover:text-signal" />
        </span>
      </a>
    </li>
  )
}

function LedgerGroup({ title, items }: { title: string; items: Contribution[] }) {
  return (
    <div className="reveal">
      <h3 className="mono-label mb-3">{title}</h3>
      <ul data-stagger>
        {items.map((contribution) => (
          <LedgerRow key={contribution.url} contribution={contribution} />
        ))}
      </ul>
    </div>
  )
}

export function OpenSource() {
  return (
    <section id="open-source" aria-labelledby="open-source-title" className="chapter">
      <div className="shell">
        <header className="chapter-head reveal">
          <p className="chapter-label">
            <b>04</b> Production ecosystems
          </p>
          <div>
            <h2 id="open-source-title" className="chapter-title">
              Open <em>source</em>
            </h2>
            <p className="chapter-lede">
              {mergedContributions.length} merged upstream contributions across Python, AI, observability, and developer-tool
              ecosystems.
            </p>
          </div>
        </header>

        <LoopFigure
          base="/media/opensource"
          figure={7}
          caption="Contributions merging upstream — one still in review"
          aspect="aspect-video sm:aspect-[21/9]"
          className="reveal mb-14"
        />

        <div className="grid gap-12">
          <LedgerGroup title="Merged upstream" items={mergedContributions} />
          <LedgerGroup title="In review" items={activeContributions} />
          <LedgerGroup title="Collaborative & prior" items={[collaborativeContribution, priorContribution]} />
        </div>
      </div>
    </section>
  )
}

export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="chapter">
      <div className="shell">
        <header className="chapter-head reveal">
          <p className="chapter-label">
            <b>05</b> Inquiry
          </p>
          <h2 id="research-title" className="chapter-title">
            Research &amp; <em>publications</em>
          </h2>
        </header>

        <div data-stagger className="grid gap-px border border-rule bg-rule lg:grid-cols-[1.25fr_1fr]">
          <article className="bg-ink p-6 md:p-10">
            <LoopFigure base="/media/research" figure={8} caption="Flagging the outlier output" className="mb-8" />
            <span className="status status-merged">Research contribution — ICICTA 2026</span>
            <h3 className="mt-6 text-3xl leading-tight text-paper md:text-4xl">
              ReCoD: A Lightweight Framework for Hallucination Detection in Large Language Models
            </h3>
            <p className="mt-5 max-w-2xl leading-relaxed text-paper-muted">
              Venue recorded in the available project brief: ICICTA 2026. Publication acceptance, authors, DOI, proceedings, and
              paper URL are not shown because they were not available for verification in the portfolio source.
            </p>
          </article>
          <article className="bg-ink p-6 md:p-10">
            <span className="status status-open">Research in progress</span>
            <h3 className="mt-6 text-3xl leading-tight text-paper">LLM Memory Degradation &amp; Self-Repair in Long-Running Agents</h3>
            <p className="mt-5 leading-relaxed text-paper-muted">
              Experimental research into diagnosing memory degradation in long-running LLM agents and evaluating evidence-grounded
              repair strategies with independent verification.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

export function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-title" className="chapter">
      <div className="shell">
        <header className="chapter-head reveal">
          <p className="chapter-label">
            <b>06</b> Credentials
          </p>
          <h2 id="certifications-title" className="chapter-title">
            Certifi<em>cations</em>
          </h2>
        </header>

        <div data-stagger className="grid gap-px border border-rule bg-rule md:grid-cols-2">
          {certifications.map((credential) => (
            <article key={credential.credentialId ?? credential.title} className="flex flex-col bg-ink p-6 md:p-10">
              <p className="mono-label">{credential.issuer}</p>
              <h3 className="mt-3 text-3xl leading-tight text-paper">{credential.title}</h3>
              {(credential.issuedAt || credential.credentialId || credential.recognition) && (
                <dl className="mt-8 grid gap-3 border-t border-rule pt-5 font-mono text-xs">
                  {credential.issuedAt && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-paper-faint">Issued</dt>
                      <dd className="text-right text-paper">{credential.issuedAt}</dd>
                    </div>
                  )}
                  {credential.credentialId && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-paper-faint">Credential ID</dt>
                      <dd className="text-right text-paper">{credential.credentialId}</dd>
                    </div>
                  )}
                  {credential.recognition && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-paper-faint">Recognition</dt>
                      <dd className="text-right text-paper">{credential.recognition}</dd>
                    </div>
                  )}
                </dl>
              )}
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {credential.skills.map((skill) => (
                  <li className="chip" key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>
              {credential.verificationUrl && (
                <a className="text-link mt-auto self-start pt-6" href={credential.verificationUrl} target="_blank" rel="noreferrer">
                  View profile <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
