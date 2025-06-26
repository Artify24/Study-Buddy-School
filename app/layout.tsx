import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Footer } from "@/components/sections/Footer"

export const metadata: Metadata = {
  title: "RKdemy TechSkills - Master Tech Skills for Your Career",
  description:
    "Transform your career with expert-led IT training, hands-on projects, and 100% placement assistance from India's leading tech education platform.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}
        <Footer />
      </body>
    </html>
  )
}
