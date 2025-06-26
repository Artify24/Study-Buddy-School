import { features } from "@/data/features"
import { Code, Users, Award, Target, Lightbulb, TrendingUp } from "lucide-react"

export function Features() {
  const trainingProcess = [
    {
      step: "01",
      title: "Assessment & Planning",
      description: "Comprehensive skill assessment and personalized learning path creation",
      icon: Target,
      color: "from-blue-500 to-purple-500",
    },
    {
      step: "02",
      title: "Intensive Training",
      description: "Hands-on learning with real-world projects and expert mentorship",
      icon: Code,
      color: "from-purple-500 to-pink-500",
    },
    {
      step: "03",
      title: "Skill Development",
      description: "Technical skills, soft skills, and interview preparation training",
      icon: Lightbulb,
      color: "from-pink-500 to-red-500",
    },
    {
      step: "04",
      title: "Job Placement",
      description: "Direct placement assistance with our 1200+ hiring partners",
      icon: TrendingUp,
      color: "from-red-500 to-orange-500",
    },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Features Grid */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Best Features of
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                {" "}
                RKDEMY TECHSKILLS
              </span>
            </h2>
            <p className="text-xl text-gray-600">Everything you need for career success</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <div
                  key={feature.id}
                  className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-100"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 150}ms both`,
                  }}
                >
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${feature.color} bg-gray-100`}
                  >
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Training Process */}
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-12 mb-20">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Training Process</h3>
            <p className="text-xl text-gray-600">From assessment to placement - your complete journey</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainingProcess.map((process, index) => {
              const IconComponent = process.icon
              return (
                <div key={index} className="text-center">
                  <div
                    className={`inline-flex w-20 h-20 bg-gradient-to-r ${process.color} rounded-2xl items-center justify-center text-white font-bold text-2xl mb-6 shadow-lg hover:scale-110 transition-transform`}
                  >
                    {process.step}
                  </div>
                  <div
                    className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${process.color} text-white mb-4 shadow-lg`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{process.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{process.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* In-House Student Benefits */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">For In-House Students</h3>
              <p className="text-lg text-gray-600 mb-8">Comprehensive support system for guaranteed success</p>
            </div>

            <div className="space-y-6">
              {[
                "Industry-Focused Training – Learn job-ready skills with real-world projects",
                "Soft Skills & Interview Preparation – Mock interviews, HR rounds, and communication training",
                "Resume & LinkedIn Optimisation – Craft a strong profile to attract recruiters",
                "Exclusive Job Referrals – Priority access to our hiring partners",
                "Final Placement Support – Career guidance until you land a job",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl p-8 text-white">
            <div className="text-center mb-8">
              <Award className="w-16 h-16 mx-auto mb-4 text-yellow-400" />
              <h4 className="text-2xl font-bold mb-2">Success Guarantee</h4>
              <p className="text-purple-100">We&apos;re committed to your success</p>
            </div>

            <div className="space-y-4">
              {[
                { icon: Users, text: "Personal mentor assigned" },
                { icon: Code, text: "Live project portfolio" },
                { icon: Award, text: "Industry certification" },
                { icon: TrendingUp, text: "Career growth tracking" },
              ].map((benefit, index) => {
                const IconComponent = benefit.icon
                return (
                  <div key={index} className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <IconComponent className="w-6 h-6 text-yellow-400" />
                    <span className="text-purple-100">{benefit.text}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
