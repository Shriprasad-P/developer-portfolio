import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { TechMarquee } from "@/components/tech-marquee"
import { Footer } from "@/components/footer"
import { SmoothScroll } from "@/components/smooth-scroll"
import { FeaturedWork } from "@/components/featured-work"
import { Certifications, OpenSource, Research } from "@/components/evidence-sections"
import { AILabs } from "@/components/ai-labs"
import { RevealObserver } from "@/components/reveal-observer"
import { ScrollFilm } from "@/components/scroll-film"

export default function Home() {
  return (
    <SmoothScroll>
      <ScrollFilm />
      <RevealObserver />
      <Navbar />
      <main id="main">
        <Hero />
        <FeaturedWork />
        <AILabs />
        <OpenSource />
        <Research />
        <Certifications />
        <About />
        <TechMarquee />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
