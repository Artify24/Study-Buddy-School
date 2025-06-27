import type { Metadata } from "next"
import { Header } from "@/components/sections/Header"
import { CoursesHero } from "@/components/sections/CoursesHero"
import { CoursesShowcase } from "@/components/sections/CoursesShowcase"
import { WhyChooseUs } from "@/components/sections/WhyChooseUs"
import { PlacementHighlights } from "@/components/sections/PlacementHighlights"
import { TestimonialsPreview } from "@/components/sections/TestimonialsPreview"
import { CTASection } from "@/components/sections/CTASection"
import { Footer } from "@/components/sections/Footer"

export const metadata: Metadata = {
  title: "Courses - RKdemy TechSkills | Professional IT Training Programs",
  description:
    "Explore our comprehensive IT training courses with 100% job guarantee. Full Stack Development, Java, Python, and more. Expert-led training with placement assistance.",
  keywords:
    "IT courses, programming training, full stack development, java course, python course, web development, job guarantee",
}

export default function CoursesPage() {
  return (
    <>
      <Header />
      <main>
        <CoursesHero />
        <CoursesShowcase />
        <WhyChooseUs />
        <PlacementHighlights />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
