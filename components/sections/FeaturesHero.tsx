"use client"

import { useState, useEffect } from "react"
import { Sparkles, Target, Users, Award } from "lucide-react"

export function FeaturesHero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl animate-bounce-gentle"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div
            className={`text-white space-y-8 transform transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
            }`}
          >
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm">
                <Sparkles className="w-4 h-4" />
                <span>Our Features</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Comprehensive
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                  {" "}
                  Training Programs
                </span>
              </h1>

              <p className="text-xl text-blue-100 leading-relaxed">
                Discover comprehensive training programs designed to transform your career with industry-focused skills
                and guaranteed placement support.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Target, label: "Industry-Focused", color: "from-green-400 to-teal-400" },
                { icon: Users, label: "Expert Mentorship", color: "from-blue-400 to-cyan-400" },
                { icon: Award, label: "Job Guarantee", color: "from-purple-400 to-pink-400" },
                { icon: Sparkles, label: "Live Projects", color: "from-orange-400 to-red-400" },
              ].map((item, index) => {
                const IconComponent = item.icon
                return (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:scale-105 transition-transform"
                  >
                    <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${item.color} text-white mb-2`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="font-semibold">{item.label}</div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Content - Feature Stats */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
            }`}
          >
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-8 text-center">Training Excellence</h3>

              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { value: "100%", label: "Job Guarantee", color: "from-green-500 to-teal-500" },
                  { value: "1200+", label: "Companies", color: "from-blue-500 to-cyan-500" },
                  { value: "95%", label: "Success Rate", color: "from-purple-500 to-pink-500" },
                  { value: "₹8.5L", label: "Avg Package", color: "from-orange-500 to-red-500" },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className={`bg-gradient-to-br ${stat.color} rounded-xl p-4 text-white text-center hover:scale-105 transition-transform`}
                  >
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-sm opacity-90">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <div className="text-white/80 text-sm mb-2">Trusted by</div>
                <div className="text-2xl font-bold text-white">500,000+ Students</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
