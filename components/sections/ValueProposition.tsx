"use client"

import { useEffect, useState } from "react"
import { StatsVisual } from "./StatsVisual"

interface StatCardProps {
  end: number
  label: string
  suffix?: string
  delay?: number
  icon: string
  gradient: string
}

function StatCard({ end, label, suffix = "", delay = 0, icon, gradient }: StatCardProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      const duration = 2000
      const steps = 60
      const increment = end / steps
      let current = 0

      const counter = setInterval(() => {
        current += increment
        if (current >= end) {
          clearInterval(counter)
          setCount(end)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)
    }, delay)

    return () => clearTimeout(timer)
  }, [end, delay])

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 text-center group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div
        className={`w-16 h-16 ${gradient} rounded-2xl mx-auto mb-6 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300`}
        aria-hidden="true"
      >
        {icon}
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-2">
        {Number(count).toLocaleString()}
        {suffix}
      </div>
      <div className="text-gray-600 font-medium">{label}</div>
    </div>
  )
}

export function StatsSection() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Responsive Flex Container */}
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:min-h-[500px]">
          {/* Left Content */}
          <div className="w-full lg:w-[45%] space-y-8 text-center lg:text-left">
            <div>
              <h2 className="text-5xl lg:text-6xl font-bold mb-6 text-gray-900">
                Learn with{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Passion
                </span>
              </h2>
              <h3 className="text-4xl lg:text-5xl font-bold mb-6">
                Live with{" "}
                <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                  Purpose
                </span>
              </h3>
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Join thousands of students who have transformed their careers with our comprehensive tech education
                programs and achieved their dreams.
              </p>
            </div>

            {/* Mini Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-indigo-600">14+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-emerald-600">5L+</div>
                <div className="text-sm text-gray-600">Students Educated</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="w-full lg:w-[50%] h-[300px] sm:h-[400px]">
            <StatsVisual />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          <StatCard
            end={115000}
            label="YouTube Subscribers"
            delay={200}
            icon="📺"
            gradient="bg-gradient-to-r from-red-400 to-pink-500"
          />
          <StatCard
            end={11223}
            label="Classes Complete"
            delay={400}
            icon="🎓"
            gradient="bg-gradient-to-r from-blue-400 to-indigo-500"
          />
          <StatCard
            end={500000}
            label="Students Enrolled"
            delay={600}
            icon="👥"
            gradient="bg-gradient-to-r from-emerald-400 to-teal-500"
          />
          <StatCard
            end={47482}
            label="Hours of Content"
            delay={800}
            icon="⏱️"
            gradient="bg-gradient-to-r from-orange-400 to-yellow-500"
          />
        </div>
      </div>
    </section>
  )
}
