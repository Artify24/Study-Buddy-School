import type { Metadata } from "next"
import { Header } from "@/components/sections/Header"
import { FeaturesHero } from "@/components/sections/FeaturesHero"
import { Features } from "@/components/sections/Features"
import { PlacementBenefits } from "@/components/sections/PlacementBenefits"

export const metadata: Metadata = {
  title: "Features - RKdemy TechSkills | Training Programs & Placement Benefits",
  description:
    "Discover our comprehensive IT training features: expert-led courses, hands-on projects, placement assistance, and career support programs.",
}

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main>
        <FeaturesHero />
        <Features />
        <PlacementBenefits />
      </main>
    </>
  )
}
