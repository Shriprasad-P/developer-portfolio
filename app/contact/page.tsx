import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { SmoothScroll } from "@/components/smooth-scroll"

export default function ContactPage() {
    return (
        <SmoothScroll>
            <Navbar />
            <main id="main" className="min-h-screen pt-20">
                <ContactForm />
            </main>
            <Footer />
        </SmoothScroll>
    )
}
