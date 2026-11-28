import { technicalStack } from "@/lib/portfolio-data"

/** Technical stack as a specification table: grouped, scannable, nothing moving. */
export function TechMarquee() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="chapter">
      <div className="shell">
        <header className="chapter-head reveal">
          <p className="chapter-label">
            <b>08</b> Technical stack
          </p>
          <h2 id="stack-title" className="chapter-title">
            Tools, applied with <em>intent.</em>
          </h2>
        </header>

        <dl data-stagger className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {technicalStack.map((group) => (
            <div key={group.label} className="bg-ink p-6">
              <dt className="mono-label">{group.label}</dt>
              <dd className="mt-4">
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-paper">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
