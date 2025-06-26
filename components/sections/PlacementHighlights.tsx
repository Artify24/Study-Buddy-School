import { placementBenefits } from "@/data/placementBenefits"
import { PlacementBenefitCard } from "@/components/ui/PlacementBenefitCard"
import { Button } from "@/components/ui/button"
import { ArrowRight, Briefcase, TrendingUp, Users, Building } from "lucide-react"

export function PlacementHighlights() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Briefcase className="w-4 h-4" />
            <span>100% Placement Assistance</span>
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Your Dream Job
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent"> Awaits</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            With our comprehensive placement support, industry connections, and dedicated career guidance, we ensure you
            land the perfect role that matches your skills and aspirations
          </p>
        </div>

        {/* Placement Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center p-8 bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl border border-green-100">
            <div className="inline-flex p-4 bg-green-100 rounded-2xl mb-4">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">95%</div>
            <div className="text-gray-600">Placement Rate</div>
          </div>
          <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
            <div className="inline-flex p-4 bg-blue-100 rounded-2xl mb-4">
              <Building className="w-8 h-8 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">1200+</div>
            <div className="text-gray-600">Hiring Partners</div>
          </div>
          <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100">
            <div className="inline-flex p-4 bg-purple-100 rounded-2xl mb-4">
              <Users className="w-8 h-8 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">500K+</div>
            <div className="text-gray-600">Students Placed</div>
          </div>
          <div className="text-center p-8 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border border-orange-100">
            <div className="inline-flex p-4 bg-orange-100 rounded-2xl mb-4">
              <Briefcase className="w-8 h-8 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">₹8.5L</div>
            <div className="text-gray-600">Average Package</div>
          </div>
        </div>

        {/* Placement Process */}
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-12 mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Placement Process</h3>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Skill Assessment",
                description: "Comprehensive evaluation of your technical and soft skills",
                color: "from-blue-500 to-purple-500",
              },
              {
                step: "02",
                title: "Profile Building",
                description: "Resume optimization and LinkedIn profile enhancement",
                color: "from-purple-500 to-pink-500",
              },
              {
                step: "03",
                title: "Interview Prep",
                description: "Mock interviews, technical rounds, and HR preparation",
                color: "from-pink-500 to-red-500",
              },
              {
                step: "04",
                title: "Job Placement",
                description: "Direct referrals to our 1200+ hiring partner companies",
                color: "from-red-500 to-orange-500",
              },
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div
                  className={`inline-flex w-16 h-16 bg-gradient-to-r ${process.color} rounded-2xl items-center justify-center text-white font-bold text-xl mb-4 shadow-lg`}
                >
                  {process.step}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{process.title}</h4>
                <p className="text-gray-600 leading-relaxed">{process.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Placement Benefits Grid */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-4">Placement Benefits</h3>
          <p className="text-center text-gray-600 mb-12 text-lg">Everything you need for career success</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {placementBenefits.map((benefit, index) => (
              <div
                key={benefit.id}
                className="transform hover:scale-105 transition-all duration-300"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 100}ms both`,
                }}
              >
                <PlacementBenefitCard benefit={benefit} />
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl p-12 text-white">
          <h3 className="text-4xl font-bold mb-4">Ready to Start Your Career Journey?</h3>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join thousands of successful graduates who landed their dream jobs with our placement assistance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 text-lg rounded-xl font-semibold">
              Get Placement Support
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 text-lg rounded-xl font-semibold"
            >
              View Success Stories
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
