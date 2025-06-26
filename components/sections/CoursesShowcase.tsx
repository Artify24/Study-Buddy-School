"use client"

import { useState } from "react"
import { courses } from "@/data/courses"
import { CourseCard } from "@/components/ui/CourseCard"
import { Button } from "@/components/ui/button"
import { ArrowRight, Filter, BookOpen, Zap } from "lucide-react"

export function CoursesShowcase() {
  const [activeFilter, setActiveFilter] = useState("all")

  const filters = [
    { id: "all", label: "All Courses 📚", count: courses.length },
    { id: "beginner", label: "Beginner 🌱", count: courses.filter((c) => c.level.includes("Beginner")).length },
    { id: "advanced", label: "Advanced 🚀", count: courses.filter((c) => c.level.includes("Advanced")).length },
    { id: "popular", label: "Popular 🔥", count: courses.filter((c) => c.popular).length },
  ]

  const filteredCourses = courses
    .filter((course) => {
      if (activeFilter === "all") return true
      if (activeFilter === "beginner") return course.level.includes("Beginner")
      if (activeFilter === "advanced") return course.level.includes("Advanced")
      if (activeFilter === "popular") return course.popular
      return true
    })
    .slice(0, 6)

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4 hover:scale-105 transition-transform">
            <BookOpen className="w-4 h-4" />
            <span>Our Courses 📖</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Choose Your
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}
              Learning Path 🛤️
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Expert-designed courses with hands-on projects 💻
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {[
            { icon: "📚", value: "12+", label: "Expert Courses", color: "from-blue-400 to-purple-400" },
            { icon: "⏱️", value: "500+", label: "Hours Content", color: "from-green-400 to-teal-400" },
            { icon: "🎓", value: "50K+", label: "Students Enrolled", color: "from-purple-400 to-pink-400" },
          ].map((stat, index) => (
            <div
              key={index}
              className={`text-center p-6 bg-gradient-to-br ${stat.color} rounded-2xl text-white hover:scale-105 transition-all duration-300 cursor-pointer`}
            >
              <div className="text-3xl mb-2 animate-bounce">{stat.icon}</div>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Course Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <div className="flex items-center space-x-2 text-gray-600 mr-4">
            <Filter className="w-4 h-4" />
            <span className="font-medium">Filter:</span>
          </div>
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${
                activeFilter === filter.id
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-50 shadow-md"
              }`}
            >
              {filter.label}
              <span className="ml-1 text-xs opacity-75">({filter.count})</span>
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredCourses.map((course, index) => (
            <div
              key={course.id}
              className="transform hover:scale-105 transition-all duration-300"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 100}ms both`,
              }}
            >
              <CourseCard course={course} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            <Zap className="mr-2 w-5 h-5" />
            View All Courses 🚀
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  )
}
