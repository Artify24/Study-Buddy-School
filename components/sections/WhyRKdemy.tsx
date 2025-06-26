import { whyChooseUsItems } from "@/data/whyChooseUs"
import { WhyChooseCard } from "@/components/ui/WhyChooseCard"
import { CheckCircle, Star, Award, Code, Users, Target } from "lucide-react"
import {HeroVisual} from "./AboutEditor"

export function WhyRKdemy() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Description with Visual */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold">
                <Star className="w-4 h-4" />
                <span>Our Story</span>
              </div>

              <h2 className="text-4xl font-bold text-gray-900">
                Why
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {" "}
                  RKdemy TechSkills?
                </span>
              </h2>

              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  <strong className="text-purple-600">RKDEMY</strong> is an educational institute specializing in
                  entrance exams, diplomas, and degree engineering coaching. Since 2010, our expert faculty has educated
                  more than 5 lakh students, making us one of India&apos;s most trusted educational platforms.
                </p>
                <p>
                  Recognizing the evolving needs of students and embracing digital technology, RKDEMY developed a
                  comprehensive E-Learning ecosystem. Today,{" "}
                  <strong className="text-blue-600">RKdemy TechSkills</strong> extends our expertise to IT training and
                  placements.
                </p>
              </div>
            </div>

            {/* Key Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Award, label: "14+ Years", sublabel: "Experience", color: "text-purple-600" },
                { icon: Users, label: "500K+", sublabel: "Students", color: "text-blue-600" },
                { icon: Target, label: "95%", sublabel: "Success Rate", color: "text-green-600" },
                { icon: Code, label: "1200+", sublabel: "Companies", color: "text-orange-600" },
              ].map((item, index) => {
                const IconComponent = item.icon
                return (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-xl p-4 text-center hover:shadow-lg transition-all duration-300"
                  >
                    <IconComponent className={`w-8 h-8 mx-auto mb-2 ${item.color}`} />
                    <div className="text-2xl font-bold text-gray-900">{item.label}</div>
                    <div className="text-sm text-gray-600">{item.sublabel}</div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Code Editor Visual */}
          <div className="relative">
            <HeroVisual />
          </div>
        </div>

        {/* Mission & Vision */}
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-6 sm:p-8 md:p-12 mb-16">
      {/* Header */}
      <div className="text-center mb-10 sm:mb-12">
        <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
          Our Mission & Vision
        </h3>
        <p className="text-lg sm:text-xl text-gray-600">
          Empowering students through education
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {/* Mission Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg text-center flex flex-col items-center">
          <div className="inline-flex p-4 bg-purple-100 rounded-2xl mb-4">
            <Target className="w-8 h-8 text-purple-600" />
          </div>
          <h4 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
            Our Mission
          </h4>
          <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
            To bridge the gap between academic learning and industry requirements by providing
            comprehensive IT training with guaranteed placement assistance.
          </p>
        </div>

        {/* Vision Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg text-center flex flex-col items-center">
          <div className="inline-flex p-4 bg-blue-100 rounded-2xl mb-4">
            <Award className="w-8 h-8 text-blue-600" />
          </div>
          <h4 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
            Our Vision
          </h4>
          <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
            To become India&apos;s leading platform for tech education, creating a skilled workforce
            that drives innovation and economic growth.
          </p>
        </div>
      </div>
    </div>

        {/* What Makes Us Different */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">What Makes Us Different</h3>
            <p className="text-xl text-gray-600">A choice that makes the difference in your career journey</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUsItems.map((item, index) => (
              <div
                key={item.id}
                className="transform hover:scale-105 transition-all duration-300"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 100}ms both`,
                }}
              >
                <WhyChooseCard item={item} />
              </div>
            ))}
          </div>
        </div>

        {/* Key Differentiators */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-8">Why Students Choose Us</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Learn from expert faculty with 13+ years of industry experience",
              "Work on real-world projects: e-commerce, blogs, and portfolio applications",
              "100% guaranteed placement assistance with dedicated support team",
            ].map((point, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <div className="flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
                <p className="text-purple-100">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
