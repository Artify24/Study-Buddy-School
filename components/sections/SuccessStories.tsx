"use client"

import { useState, useEffect } from "react"
import { testimonials } from "@/data/testimonials"
import { TestimonialCard } from "@/components/ui/TestimonialCard"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Quote, Star, Users } from "lucide-react"

export function SuccessStories() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 backdrop-blur-sm">
            <Users className="w-4 h-4" />
            <span>Success Stories</span>
          </div>
          <h2 className="text-5xl font-bold mb-6">
            Real Stories,
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              {" "}
              Real Success
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Hear from our graduates who transformed their careers and landed their dream jobs with RKdemy TechSkills
            training and placement support
          </p>
        </div>

        {/* Success Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            { value: "95%", label: "Placement Rate", icon: "🎯" },
            { value: "500K+", label: "Success Stories", icon: "🌟" },
            { value: "₹8.5L", label: "Average Package", icon: "💰" },
            { value: "1200+", label: "Hiring Partners", icon: "🤝" },
          ].map((metric, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20"
            >
              <div className="text-3xl mb-2">{metric.icon}</div>
              <div className="text-3xl font-bold text-white mb-1">{metric.value}</div>
              <div className="text-gray-300 text-sm">{metric.label}</div>
            </div>
          ))}
        </div>

        {/* Featured Testimonial */}
        <div className="relative mb-16">
          <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/20">
            <div className="flex items-center justify-between mb-8">
              <Quote className="w-16 h-16 text-purple-400" />
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>

            <blockquote className="text-2xl text-gray-100 mb-8 leading-relaxed font-light">
              &quot;{testimonials[currentIndex].feedback}&quot;
            </blockquote>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {testimonials[currentIndex].name.charAt(0)}
                </div>
                <div>
                  <div className="text-xl font-bold text-white">{testimonials[currentIndex].name}</div>
                  <div className="text-purple-400 font-semibold">{testimonials[currentIndex].role}</div>
                  <div className="text-gray-400 text-sm">{testimonials[currentIndex].company}</div>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button
                  onClick={prevTestimonial}
                  variant="outline"
                  size="sm"
                  className="border-white/30 text-white hover:bg-white/10 rounded-full p-3"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <Button
                  onClick={nextTestimonial}
                  variant="outline"
                  size="sm"
                  className="border-white/30 text-white hover:bg-white/10 rounded-full p-3"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* All Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`transform transition-all duration-500 ${
                index === currentIndex ? "scale-105 opacity-100" : "scale-95 opacity-70"
              }`}
            >
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center space-x-3 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index)
                setIsAutoPlaying(false)
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-purple-400 w-8" : "bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
