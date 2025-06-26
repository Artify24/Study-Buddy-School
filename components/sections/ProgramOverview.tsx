"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { CheckCircle, Code, Briefcase, Users, ArrowRight, Clock, Target } from "lucide-react"

export function ProgramOverview() {
  const [activeTab, setActiveTab] = useState(0)

  const programs = [
    {
      title: "Full Stack Development",
      duration: "6 Months",
      price: "₹45,000",
      originalPrice: "₹60,000",
      icon: Code,
      popular: true,
      skills: ["React.js", "Node.js", "MongoDB", "Express.js", "JavaScript ES6+"],
      projects: ["E-commerce Platform", "Social Media Application", "Portfolio Website"],
      guarantee: "₹3-8L Package",
    },
    {
      title: "Java Development",
      duration: "4 Months",
      price: "₹35,000",
      originalPrice: "₹45,000",
      icon: Briefcase,
      skills: ["Core Java", "Spring Boot", "Hibernate", "MySQL", "REST APIs"],
      projects: ["Banking System", "Inventory Management", "Web Application"],
      guarantee: "₹4-10L Package",
    },
    {
      title: "Python Development",
      duration: "5 Months",
      price: "₹40,000",
      originalPrice: "₹50,000",
      icon: Users,
      skills: ["Python", "Django", "Flask", "PostgreSQL", "Data Science"],
      projects: ["Web Scraper", "Data Analytics Tool", "REST API"],
      guarantee: "₹3-12L Package",
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              {" "}
              Career Path
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Industry-focused programs designed for guaranteed job placement
          </p>
        </div>

        {/* Program Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {programs.map((program, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === index
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-50 shadow-md"
              }`}
            >
              {program.title}
              {program.popular && activeTab === index && (
                <span className="ml-2 bg-yellow-400 text-gray-900 px-2 py-1 rounded-full text-xs font-bold">
                  Popular
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Active Program Details */}
        <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-100">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Program Info */}
            <div className="space-y-8">
              <div className="flex items-center space-x-6">
                <div className="p-4 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl text-white shadow-lg">
                  {(() => {
                    const IconComponent = programs[activeTab].icon
                    return <IconComponent className="w-10 h-10" />
                  })()}
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-gray-900">{programs[activeTab].title}</h3>
                  <div className="flex items-center space-x-6 text-gray-600 mt-2">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {programs[activeTab].duration}
                    </span>
                    <span className="flex items-center">
                      <Target className="w-4 h-4 mr-1" />
                      {programs[activeTab].guarantee}
                    </span>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Skills You&apos;ll Master</h4>
                <div className="flex flex-wrap gap-3">
                  {programs[activeTab].skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-medium hover:bg-purple-200 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Live Projects</h4>
                <div className="space-y-3">
                  {programs[activeTab].projects.map((project, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700 font-medium">{project}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing */}
              <div className="flex items-center justify-between p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl">
                <div>
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl font-bold text-gray-900">{programs[activeTab].price}</span>
                    <span className="text-xl text-gray-500 line-through">{programs[activeTab].originalPrice}</span>
                  </div>
                  <div className="text-green-600 font-semibold mt-1">
                    Save{" "}
                    {Math.round(
                      ((Number.parseInt(programs[activeTab].originalPrice.replace(/[^\d]/g, "")) -
                        Number.parseInt(programs[activeTab].price.replace(/[^\d]/g, ""))) /
                        Number.parseInt(programs[activeTab].originalPrice.replace(/[^\d]/g, ""))) *
                        100,
                    )}
                    %
                  </div>
                </div>
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg rounded-xl shadow-lg">
                  Enroll Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Program Benefits */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h4 className="text-2xl font-bold text-gray-900 mb-6">Program Includes</h4>
              <div className="space-y-4">
                {[
                  "Live Interactive Classes",
                  "1:1 Doubt Resolution",
                  "Industry Expert Mentorship",
                  "Real-world Project Portfolio",
                  "Interview Preparation",
                  "Resume Building Support",
                  "100% Job Placement Assistance",
                  "Lifetime Community Access",
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
