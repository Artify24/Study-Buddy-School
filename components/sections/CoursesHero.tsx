"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Star, Users, Award, BookOpen, Target, Clock, Phone } from "lucide-react"
import Link from "next/link"

export function CoursesHero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-purple-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-16 w-48 h-48 bg-blue-100/40 rounded-full blur-2xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[80vh]">
          {/* Left Content */}
          <div
            className={`space-y-6 lg:space-y-8 transform transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
            }`}
          >
            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <Badge className="bg-white text-purple-700 border-purple-200 px-3 sm:px-4 py-2 shadow-sm text-xs sm:text-sm">
                <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500 mr-1 sm:mr-2" />
                4.9 Rating
              </Badge>
              <Badge className="bg-white text-blue-700 border-blue-200 px-3 sm:px-4 py-2 shadow-sm text-xs sm:text-sm">
                <Users className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500 mr-1 sm:mr-2" />
                500K+ Students
              </Badge>
              <Badge className="bg-white text-green-700 border-green-200 px-3 sm:px-4 py-2 shadow-sm text-xs sm:text-sm">
                <Award className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mr-1 sm:mr-2" />
                Job Guarantee
              </Badge>
            </div>

            {/* Main Headline */}
            <div className="space-y-4 lg:space-y-6">
              <div className="space-y-3 lg:space-y-4">
                <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-3 sm:px-4 py-2 rounded-full text-sm font-semibold">
                  <BookOpen className="w-4 h-4" />
                  <span>Professional IT Training</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                  Master
                  <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    {" "}
                    Tech Skills
                  </span>
                  <br />
                  Land Your Dream Job
                </h1>
              </div>

              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-xl">
                Choose from our comprehensive range of industry-focused courses designed by experts. Get{" "}
                <span className="font-semibold text-purple-600">100% job placement guarantee</span> with every program.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-gray-100 shadow-lg">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Target className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium text-sm sm:text-base">Job Guarantee</span>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium text-sm sm:text-base">3-6 Months</span>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium text-sm sm:text-base">Expert Mentors</span>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium text-sm sm:text-base">Live Projects</span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button
                size="lg"
                
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Phone className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                <Link href={"/contact"}>Contact Us</Link>
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-purple-300 text-purple-700 hover:bg-purple-50 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-xl shadow-md hover:shadow-lg transition-all duration-300 bg-transparent"
              >
                <Link href={"#"}>Explore More</Link>
              </Button>
            </div>

       
          </div>

          {/* Right Content - Course Stats */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
            }`}
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xl">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8 text-center">
                Course Highlights
              </h3>

              <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                {[
                  { value: "12+", label: "Courses", color: "from-blue-500 to-cyan-500" },
                  { value: "500+", label: "Hours Content", color: "from-green-500 to-teal-500" },
                  { value: "95%", label: "Success Rate", color: "from-purple-500 to-pink-500" },
                  { value: "₹8.5L", label: "Avg Package", color: "from-orange-500 to-red-500" },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className={`bg-gradient-to-br ${stat.color} rounded-xl p-3 sm:p-4 text-white text-center hover:scale-105 transition-transform`}
                  >
                    <div className="text-lg sm:text-2xl font-bold">{stat.value}</div>
                    <div className="text-xs sm:text-sm opacity-90">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 sm:space-y-4">
                <h4 className="text-base sm:text-lg font-semibold text-gray-900">What&apos;s Included:</h4>
                {["Live Interactive Classes", "Real-world Projects", "1:1 Mentorship", "Job Placement Support"].map(
                  (feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm sm:text-base">{feature}</span>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
