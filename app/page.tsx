import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { TrustBar } from "@/components/trust-bar"
import { JobCategories } from "@/components/job-categories"
import { AdvantagesSection } from "@/components/advantages-section"
import { ProcessSection } from "@/components/process-section"
import { EnterprisesSection } from "@/components/enterprises-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { ChatbotWidget } from "@/components/chatbot-widget"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustBar />
        <JobCategories />
        <AdvantagesSection />
        <ProcessSection />
        <EnterprisesSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
      <ChatbotWidget />
    </>
  )
}
