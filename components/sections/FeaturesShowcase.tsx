"use client"

import { useState } from "react"
import { features } from "@/data/features"
import { Button } from "@/components/ui/button"
import { CheckCircle, Sparkles } from "lucide-react"

export function FeaturesShowcase() {
  const [activeFeature, setActiveFeature] = useState(0)

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-4 hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4" />
            <span>Why Choose RKdemy ✨</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              {" "}
              Succeed 🚀
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Complete ecosystem for your tech career transformation 💼
          </p>
        </div>

        {/* Interactive Features */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Features List */}
          <div className="space-y-4">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              const isActive = activeFeature === index

              return (
                <div
                  key={feature.id}
                  className={`group cursor-pointer transition-all duration-300 ${
                    isActive ? "transform scale-105" : "hover:scale-102"
                  }`}
                  onMouseEnter={() => setActiveFeature(index)}
                  onClick={() => setActiveFeature(index)}
                >
                  <div
                    className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200 shadow-xl"
                        : "bg-white border-gray-200 hover:border-purple-100 hover:shadow-lg"
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div
                        className={`p-3 rounded-xl transition-all duration-300 ${
                          isActive
                            ? "bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-lg scale-110"
                            : `${feature.color} bg-gray-50 group-hover:bg-purple-50`
                        }`}
                      >
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3
                          className={`text-xl font-bold mb-2 transition-colors ${
                            isActive ? "text-purple-600" : "text-gray-900 group-hover:text-purple-600"
                          }`}
                        >
                          {feature.title} {isActive && "✨"}
                        </h3>
                        <p className="text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Visual Showcase */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-400/20 to-blue-400/20 rounded-3xl blur-xl animate-pulse"></div>
            <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 hover:shadow-3xl transition-all duration-500">
              <div className="text-center space-y-6">
                <div
                  className={`inline-flex p-4 rounded-2xl ${features[activeFeature].color} bg-gray-50 hover:scale-110 transition-transform`}
                >
                  {(() => {
                    const IconComponent = features[activeFeature].icon
                    return <IconComponent className="w-12 h-12" />
                  })()}
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{features[activeFeature].title}</h3>
                  <p className="text-gray-600 leading-relaxed">{features[activeFeature].description}</p>
                </div>

                {/* Interactive Benefits */}
                <div className="grid grid-cols-2 gap-3 pt-4">
                  {["Expert Mentors 👨‍🏫", "Live Projects 💻", "Industry Exposure 🏢", "Career Support 🎯"].map(
                    (benefit, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-2 text-sm text-gray-600 p-2 bg-gray-50 rounded-lg hover:bg-purple-50 hover:scale-105 transition-all duration-200 cursor-pointer"
                      >
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>{benefit}</span>
                      </div>
                    ),
                  )}
                </div>

                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-xl hover:scale-105 transition-all duration-300">
                  Explore Feature 🔍
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
