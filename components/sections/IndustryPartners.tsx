"use client"

import { companies } from "@/data/companies"
import Image from "next/image"
import { Building, TrendingUp, Users } from "lucide-react"

export function IndustryPartners() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span>🤝</span>
            <span>Industry Partners</span>
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Trusted by
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}
              Leading Companies
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our strong industry partnerships ensure direct access to top companies and exclusive job opportunities for
            our graduates
          </p>
        </div>

        {/* Partnership Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="inline-flex p-4 bg-blue-100 rounded-2xl mb-4">
              <Building className="w-8 h-8 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">1200+</div>
            <div className="text-gray-600">Partner Companies</div>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="inline-flex p-4 bg-green-100 rounded-2xl mb-4">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">100+</div>
            <div className="text-gray-600">Monthly Openings</div>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="inline-flex p-4 bg-purple-100 rounded-2xl mb-4">
              <Users className="w-8 h-8 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">95%</div>
            <div className="text-gray-600">Hiring Success</div>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="inline-flex p-4 bg-orange-100 rounded-2xl mb-4">
              <span className="text-2xl">🤝</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">50+</div>
            <div className="text-gray-600">New Partners/Month</div>
          </div>
        </div>

        {/* Company Categories */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">MNCs & Fortune 500</h3>
            <p className="text-gray-600 mb-6">Global technology leaders and multinational corporations</p>
            <div className="space-y-2">
              {["TCS", "Infosys", "Wipro", "Accenture", "IBM"].map((company, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">{company}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Startups & Scale-ups</h3>
            <p className="text-gray-600 mb-6">Fast-growing startups and innovative tech companies</p>
            <div className="space-y-2">
              {["Zomato", "Paytm", "Flipkart", "Ola", "Swiggy"].map((company, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">{company}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Product Companies</h3>
            <p className="text-gray-600 mb-6">Leading product-based technology companies</p>
            <div className="space-y-2">
              {["Microsoft", "Google", "Amazon", "Adobe", "Salesforce"].map((company, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-gray-700">{company}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Company Logos Carousel */}
        <div className="bg-white rounded-3xl p-12 shadow-lg border border-gray-100">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Our Hiring Partners</h3>
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll space-x-16 items-center">
              {[...companies, ...companies, ...companies].map((company, index) => (
                <div
                  key={`${company.id}-${index}`}
                  className="flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-500 transform hover:scale-110"
                >
                  <Image
                    src={company.logo || "/placeholder.svg"}
                    alt={`${company.name} logo`}
                    width={140}
                    height={70}
                    className="h-12 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Partnership Benefits */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Exclusive Partnership Benefits</h3>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Our strong industry relationships mean better opportunities, faster placements, and higher packages for our
            students
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-2xl font-bold mb-2">Direct Referrals</div>
              <div className="text-blue-100">Skip the queue with direct company referrals</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-2xl font-bold mb-2">Exclusive Openings</div>
              <div className="text-blue-100">Access to jobs not posted publicly</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-2xl font-bold mb-2">Higher Packages</div>
              <div className="text-blue-100">Negotiated salary packages for our students</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
