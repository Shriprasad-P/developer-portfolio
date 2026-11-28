"use client"

import { motion } from "framer-motion"
import { ArrowDownRight, Github, Linkedin } from "lucide-react"
import { certifications, mergedContributions, profile, projects } from "@/lib/portfolio-data"
import { openContactModal } from "@/components/contact-modal"
import { LoopVideo } from "@/components/loop-video"
import { CountUp } from "@/components/count-up"

// Proof first: every figure here is derived from portfolio data, not typed by hand.
const proof = [
  { value: String(mergedContributions.length).padStart(2, "0"), label: "Merged upstream PRs" },
  { value: String(projects.length).padStart(2, "0"), label: "Systems shipped" },
  { value: "ICICTA '26", label: "Research contribution" },
  { value: String(certifications.length).padStart(2, "0"), label: "Credentials" },
]

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: (index: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.1 + index * 0.08, ease: [0.2, 0.7, 0.2, 1] as const } }),
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-28 md:pt-32">
      <div className="shell grid gap-12 pb-16 lg:grid-cols-12 lg:gap-10 lg:pb-20">
        <div className="flex flex-col justify-end lg:col-span-7">
          <motion.p custom={0} variants={rise} initial="hidden" animate="show" className="chapter-label">
            <b>01</b> Introduction
          </motion.p>

          <motion.h1
            id="hero-title"
            custom={1}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-6 text-[clamp(3.25rem,9vw,8rem)] leading-[0.9] tracking-[-0.035em] text-paper"
          >
            AI systems
            <br />
            you can <em className="text-signal">verify.</em>
          </motion.h1>

          <motion.div custom={2} variants={rise} initial="hidden" animate="show" className="mt-8 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-paper">Shriprasad Patil — AI-native software engineer</p>
            <p className="mt-4 text-lg leading-relaxed text-paper-muted">
              I build agentic systems, AI-powered products, research tools, and production-grade developer infrastructure —
              designed to be checked, not just demoed.
            </p>
          </motion.div>

          <motion.div custom={3} variants={rise} initial="hidden" animate="show" className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-signal">
              View work <ArrowDownRight size={16} aria-hidden="true" />
            </a>
            <button type="button" onClick={openContactModal} className="btn btn-ghost">
              Get in touch
            </button>
          </motion.div>

          <motion.div custom={4} variants={rise} initial="hidden" animate="show" className="mt-4 flex items-center gap-2">
            <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub profile">
              <Github size={17} aria-hidden="true" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn profile">
              <Linkedin size={17} aria-hidden="true" />
            </a>
            <a href={profile.huggingFace} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Hugging Face profile">
              HF
            </a>
          </motion.div>
        </div>

        <motion.figure
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="relative lg:col-span-5"
        >
          <div className="relative aspect-square w-full overflow-hidden border border-rule bg-ink">
            <div className="absolute inset-0">
              <LoopVideo base="/hero-loop" eager />
            </div>
            {/* Corner registration marks, like a figure plate — drawn above the video. */}
            <span aria-hidden="true" className="absolute left-3 top-3 h-3 w-3 border-l border-t border-rule-strong" />
            <span aria-hidden="true" className="absolute right-3 top-3 h-3 w-3 border-r border-t border-rule-strong" />
            <span aria-hidden="true" className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-rule-strong" />
            <span aria-hidden="true" className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-rule-strong" />
          </div>
          <figcaption className="mt-3 flex justify-between gap-4 font-mono text-xs uppercase tracking-[0.1em] text-paper-faint">
            <span>Fig. 01 — Verified signal</span>
            <span>Loop · 6.4s</span>
          </figcaption>
        </motion.figure>
      </div>

      <div className="border-t border-rule">
        <dl className="shell grid grid-cols-2 lg:grid-cols-4">
          {proof.map((item, index) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              key={item.label}
              className={`py-6 pr-4 ${index % 2 === 1 ? "border-l border-rule pl-4 lg:pl-6" : ""} ${index === 2 ? "border-t border-rule lg:border-l lg:border-t-0 lg:pl-6" : ""} ${index === 3 ? "border-t border-rule lg:border-t-0" : ""}`}
            >
              <dt className="mono-label">{item.label}</dt>
              <dd className="mt-2 font-display text-4xl leading-none text-paper md:text-5xl">
                <CountUp value={item.value} delay={700 + index * 80} />
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}
