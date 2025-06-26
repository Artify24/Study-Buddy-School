import type { Metadata } from "next"
import { Header } from "@/components/sections/Header"
import { AboutHero } from "@/components/sections/AboutHero"
import { WhyRKdemy } from "@/components/sections/WhyRKdemy"
import { OurTeam } from "@/components/sections/OurTeam"
import { AboutStats } from "@/components/sections/AboutStats"

export const metadata: Metadata = {
  title: "About Us - RKdemy TechSkills | Our Story & Mission",
  description:
    "Learn about RKdemy TechSkills' journey since 2010. Meet our expert faculty and discover how we've educated 500K+ students with industry-focused IT training.",
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <WhyRKdemy />
        <OurTeam />
        <AboutStats />
      </main>
    </>
  )
}
