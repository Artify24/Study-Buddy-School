import type { Metadata } from "next"
import { Header } from "@/components/sections/Header"
import { ContactHero } from "@/components/sections/ContactHero"
import { Contact } from "@/components/sections/Contact"

export const metadata: Metadata = {
  title: "Contact Us - RKdemy TechSkills | Get In Touch",
  description:
    "Contact RKdemy TechSkills for IT training inquiries. Visit our Thane location or reach us via phone/email. Office hours: 10AM-8PM daily.",
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <ContactHero />
        <Contact />
      </main>
    </>
  )
}
