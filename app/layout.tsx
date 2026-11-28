import type React from "react"
import type { Metadata, Viewport } from "next"
import { Instrument_Serif, Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { GSAPRegistry } from "@/components/gsap-registry"
import { ContactModal } from "@/components/contact-modal"
import { profile, projects } from "@/lib/portfolio-data"
import "./globals.css"

// Display serif for headings, Geist for reading text, Geist Mono for labels and data.
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
})

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://shriprasadpatil.dev"),
  title: "Shriprasad Patil — AI-Native Software Engineer",
  description: "AI-native software engineer building agentic systems, research tools, full-stack AI products, and developer infrastructure. Explore projects, research, open-source work, and certifications.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Shriprasad Patil — AI-Native Software Engineer",
    description: "AI-native software engineer building agentic systems, research tools, full-stack AI products, and developer infrastructure.",
    images: [{ url: "/abstract-neural-network-visualization-dark-theme.jpg", width: 1024, height: 1024, alt: "Abstract neural network visualization" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shriprasad Patil — AI-Native Software Engineer",
    description: "Agentic systems, research tools, AI products, and developer infrastructure.",
    images: ["/abstract-neural-network-visualization-dark-theme.jpg"],
  },
  icons: {
    icon: "/browser-tab-logo.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#0f0e0c",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", name: "Shriprasad Patil", url: "https://shriprasadpatil.dev", email: profile.email, sameAs: [profile.github, profile.linkedin, profile.huggingFace], jobTitle: "AI-Native Software Engineer" },
      { "@type": "WebSite", name: "Shriprasad Patil", url: "https://shriprasadpatil.dev" },
      ...projects.map((project) => ({ "@type": "SoftwareSourceCode", name: project.title, description: project.description, codeRepository: project.github })),
      { "@type": "EducationalOccupationalCredential", name: "Microsoft Certified: Azure AI Fundamentals", credentialCategory: "AI-900", recognizedBy: { "@type": "Organization", name: "Microsoft" }, dateCreated: "2026-02-14", identifier: "c3DQ-uScT" },
      { "@type": "CreativeWork", name: "MCP 1st Birthday Hackathon — Contributor", url: profile.huggingFace, contributor: { "@type": "Person", name: "Shriprasad Patil" } },
    ],
  }

  return (
    <html lang="en" className={`${instrumentSerif.variable} ${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased overflow-x-hidden">
        {/* Runs before first paint: enable scroll-scrubbed scenes only for a fine pointer with motion allowed.
            Touch, reduced motion and no-JS keep the stacked layout, so nothing jumps after load. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var m=window.matchMedia;if(m('(pointer: fine)').matches&&!m('(prefers-reduced-motion: reduce)').matches&&window.innerWidth>=900)document.documentElement.classList.add('scrub-ok')}catch(e){}",
          }}
        />
        <div className="noise-overlay" />
        <GSAPRegistry />
        {children}
        <ContactModal />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  )
}
