"use client"

import { motion } from "framer-motion"
import { technicalStack } from "@/lib/portfolio-data"

function MarqueeRow({ label, items, direction = "left" }: { label: string; items: string[]; direction?: "left" | "right" }) {
  // Four copies keep the loop seamless; screen readers get one clean list instead.
  const duplicatedItems = [...items, ...items, ...items, ...items]

  return (
    <div className="relative overflow-hidden py-4">
      <ul className="sr-only-list" aria-label={label}>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <div
        aria-hidden="true"
        className={`marquee-track flex gap-8 ${direction === "left" ? "animate-marquee-left" : "animate-marquee-right"}`}
        style={{ width: "fit-content" }}
      >
        {duplicatedItems.map((item, index) => (
          <span
            key={index}
            className="marquee-word font-sans text-5xl md:text-7xl lg:text-8xl font-light tracking-tight whitespace-nowrap cursor-default"
          >
            {item}
            <span className="mx-8 text-white/20">•</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function TechMarquee() {
  return (
    <section aria-labelledby="stack-title" className="relative border-t border-white/10 py-24 overflow-hidden md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="px-8 md:px-12 mb-16"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">08 — TECHNICAL STACK</p>
        <h2 id="stack-title" className="section-title">Tools, applied with <em>intent.</em></h2>
      </motion.div>

      <div className="space-y-12">
        {technicalStack.map((group, index) => (
          <div key={group.label}>
            <p className="px-8 pb-3 font-mono text-xs tracking-[0.22em] text-[#86a8ff] md:px-12">{group.label.toUpperCase()}</p>
            <MarqueeRow label={group.label} items={group.items.map((item) => item.toUpperCase())} direction={index % 2 === 0 ? "left" : "right"} />
          </div>
        ))}
      </div>
    </section>
  )
}
