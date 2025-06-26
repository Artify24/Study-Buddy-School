"use client"

import { useState, useEffect } from "react"
import { Award, Users, Calendar, Target } from "lucide-react"

export function AboutHero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative bg-blue-50 py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-indigo-100 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-indigo-100 rounded-full blur-2xl animate-bounce-gentle"></div>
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
              <div className="inline-flex items-center space-x-2 bg-indigo-100 px-4 py-2 rounded-full text-sm font-semibold text-indigo-700">
                <Award className="w-4 h-4" />
                <span>Since 2010</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
                About
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  {" "}
                  RKdemy TechSkills
                </span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Empowering students through education since 2010. We are India&apos;s leading tech education platform with a
                mission to bridge the gap between talent and opportunity.
              </p>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gray-100 rounded-2xl p-6 border border-gray-200 shadow-sm">
                <div className="text-3xl font-bold mb-2 text-indigo-700">14+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="bg-gray-100 rounded-2xl p-6 border border-gray-200 shadow-sm">
                <div className="text-3xl font-bold mb-2 text-indigo-700">500K+</div>
                <div className="text-gray-600">Students Trained</div>
              </div>
            </div>
          </div>

          {/* Right Content - Interactive Stats */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
            }`}
          >
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200 shadow-md">
              <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">Our Journey</h3>

              <div className="space-y-6">
                {[
                  { year: "2010", milestone: "Founded RKdemy", icon: Calendar, color: "from-green-400 to-teal-400" },
                  { year: "2015", milestone: "50K+ Students", icon: Users, color: "from-blue-400 to-cyan-400" },
                  {
                    year: "2020",
                    milestone: "Digital Transformation",
                    icon: Target,
                    color: "from-purple-400 to-pink-400",
                  },
                  {
                    year: "2024",
                    milestone: "500K+ Success Stories",
                    icon: Award,
                    color: "from-orange-400 to-red-400",
                  },
                ].map((item, index) => {
                  const IconComponent = item.icon
                  return (
                    <div
                      key={index}
                      className="flex items-center space-x-4 hover:scale-105 transition-transform"
                    >
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg`}
                      >
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-lg font-bold text-gray-800">{item.year}</div>
                        <div className="text-gray-500">{item.milestone}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
