import type { Metadata } from "next"
import { Header } from "@/components/sections/Header"
import { Hero } from "@/components/sections/Hero"
import { StatsSection } from "@/components/sections/ValueProposition"
import { TestimonialsPreview } from "@/components/sections/TestimonialsPreview"
import { CallToAction } from "@/components/sections/CallToAction"
import { TrustedBy } from "@/components/sections/TrustedBy"


export const metadata: Metadata = {
  title: "RKdemy TechSkills - Transform Your Career with 100% Job Guarantee",
  description:
    "Launch your tech career in 6 months with RKdemy TechSkills. 100% job guarantee, ₹3-12L packages, expert mentorship. Join 500K+ successful graduates.",
  keywords:
    "tech career, programming training, job guarantee, software development, coding bootcamp, career transformation",
}

export default function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustedBy/>
        <StatsSection />
        <TestimonialsPreview />
        <CallToAction />
      </main>
      
    </>
  )
}
