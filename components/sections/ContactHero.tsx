"use client"

import { useState, useEffect } from "react"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function ContactHero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative bg-blue-50 py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-green-100 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-purple-100 rounded-full blur-2xl animate-bounce-gentle"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div
            className={`space-y-8 transform transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
            }`}
          >
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-full text-sm font-semibold text-green-800">
                <Phone className="w-4 h-4" />
                <span>Get In Touch</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
                Contact
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  {" "}
                  Us Today
                </span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Get in touch with us for any inquiries about our training programs, placement assistance, or career
                guidance. We&apos;re here to help you succeed.
              </p>
            </div>

            {/* Quick Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Phone, label: "Call Us", value: "+91-9136062694", color: "from-green-400 to-teal-400" },
                {
                  icon: Mail,
                  label: "Email Us",
                  value: "rkdemytechskills@gmail.com",
                  color: "from-blue-400 to-cyan-400",
                },
              ].map((contact, index) => {
                const IconComponent = contact.icon
                return (
                  <div
                    key={index}
                    className="bg-gray-100 rounded-xl p-4 border border-gray-200 hover:scale-105 transition-transform shadow-sm"
                  >
                    <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${contact.color} text-white mb-2`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="text-sm text-gray-500">{contact.label}</div>
                    <div className="font-semibold text-sm text-gray-800">{contact.value}</div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Content - Contact Stats */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
            }`}
          >
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200 shadow-md">
              <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">We&apos;re Here to Help</h3>

              <div className="space-y-6">
                {[
                  {
                    icon: Clock,
                    title: "Quick Response",
                    desc: "Get replies within 2 hours",
                    color: "from-yellow-400 to-orange-400",
                  },
                  {
                    icon: Phone,
                    title: "Free Consultation",
                    desc: "30-minute career guidance call",
                    color: "from-green-400 to-teal-400",
                  },
                  {
                    icon: MapPin,
                    title: "Visit Our Office",
                    desc: "Located in Thane, Maharashtra",
                    color: "from-blue-400 to-purple-400",
                  },
                ].map((item, index) => {
                  const IconComponent = item.icon
                  return (
                    <div key={index} className="flex items-center space-x-4 hover:scale-105 transition-transform">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-lg font-bold text-gray-800">{item.title}</div>
                        <div className="text-gray-500 text-sm">{item.desc}</div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-8 text-center bg-gray-100 rounded-2xl p-4">
                <div className="text-2xl font-bold text-gray-800">24/7</div>
                <div className="text-gray-500 text-sm">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
