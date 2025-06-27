"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"

export function CTASection() {
  const [isMobile, setIsMobile] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const ua = navigator.userAgent
    const mobile = /Android|iPhone|iPad|iPod/i.test(ua)
    setIsMobile(mobile)
  }, [])

  const handleCallClick = () => {
    if (isMobile) {
      window.location.href = "tel:+919136062694"
    } else {
      router.push("/contact")
    }
  }

  return (
    <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
              Ready to Transform Your Career?
            </h2>

            <p className="text-xl text-purple-100 max-w-3xl mx-auto leading-relaxed">
              Join thousands of successful graduates who landed their dream jobs. Start your journey today with 100%
              placement assistance and expert mentorship.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            {[
              { value: "500K+", label: "Students Placed" },
              { value: "1200+", label: "Hiring Partners" },
              { value: "95%", label: "Success Rate" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-purple-200">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              onClick={handleCallClick}
              size="lg"
              className="bg-white text-purple-600 hover:bg-gray-100 px-10 py-6 text-lg rounded-xl font-semibold"
            >
              <Phone className="mr-3 w-6 h-6" />
              Call Now: +91-9136062694
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-2 border-white text-purple-600 hover:bg-white hover:text-purple-600 px-10 py-6 text-lg rounded-xl font-semibold"
            >
              Free Consultation
            </Button>
          </div>

          <div className="bg-white/10 rounded-xl p-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-6 text-white text-sm">
              <span>✓ Free Demo Class</span>
              <span>✓ No Hidden Fees</span>
              <span>✓ EMI Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
