import { whyChooseUsItems } from "@/data/whyChooseUs"
import { WhyChooseCard } from "@/components/ui/WhyChooseCard"
import { CheckCircle, Star, Award } from "lucide-react"

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Star className="w-4 h-4" />
            <span>Why RKdemy TechSkills</span>
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            The RKdemy
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              {" "}
              Advantage
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
            Since 2010, we&apos;ve been empowering students through quality education. With 500K+ successful graduates and
            industry partnerships, we&apos;re your gateway to a thriving tech career.
          </p>

          {/* Key Highlights */}
          <div className="flex flex-wrap justify-center gap-8 text-sm">
            <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-gray-700 font-medium">14+ Years Experience</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-gray-700 font-medium">500K+ Students Trained</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-gray-700 font-medium">95% Placement Rate</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-gray-700 font-medium">1200+ Hiring Partners</span>
            </div>
          </div>
        </div>

        {/* Enhanced Description */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 mb-16 border border-white/50 shadow-xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex p-4 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900">Our Story & Mission</h3>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  <strong>RKDEMY</strong> is an educational institute specializing in entrance exams, diplomas, and
                  degree engineering coaching. Since 2010, our expert faculty has educated more than 5 lakh students,
                  making us one of India&apos;s most trusted educational platforms.
                </p>
                <p>
                  Recognizing the evolving needs of students and embracing digital technology, RKDEMY developed a
                  comprehensive E-Learning ecosystem. Today, <strong>RKdemy TechSkills</strong> extends our expertise to
                  IT training and placements, bridging the gap between academic learning and industry requirements.
                </p>
                <p>
                  Our mission is simple: <em>Empowering students through education</em>. We continuously contribute to
                  student empowerment through innovative teaching methods, industry partnerships, and guaranteed
                  placement assistance.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-2xl font-bold text-gray-900">What Makes Us Different</h4>
              <div className="space-y-4">
                {[
                  "Learn from expert faculty with 13+ years of industry experience",
                  "Work on real-world projects: e-commerce, blogs, and portfolio applications",
                  "100% guaranteed placement assistance with dedicated support team",
                  "Comprehensive soft skills and interview preparation training",
                  "Industry internship exposure for practical experience",
                  "Continuous mentorship and career guidance throughout your journey",
                ].map((point, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mt-1">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-gray-700">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us Cards */}
        <div>
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-4">Why Choose Us?</h3>
          <p className="text-center text-gray-600 mb-12 text-lg">
            A choice that makes the difference in your career journey
          </p>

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
      </div>
    </section>
  )
}
