"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, CheckCircle, TrendingUp, Users, BookOpen } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter subscription
    setIsSubscribed(true)
    setTimeout(() => setIsSubscribed(false), 3000)
    setEmail("")
  }

  return (
    <section className="py-24 bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm">
                <Mail className="w-4 h-4" />
                <span>Stay Updated</span>
              </div>

              <h2 className="text-5xl font-bold leading-tight">
                Never Miss an
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                  {" "}
                  Opportunity
                </span>
              </h2>

              <p className="text-xl text-purple-100 leading-relaxed">
                Get the latest job openings, course updates, industry insights, and career tips delivered straight to
                your inbox. Join 50K+ professionals who trust our newsletter.
              </p>
            </div>

            {/* Newsletter Benefits */}
            <div className="space-y-4">
              {[
                { icon: TrendingUp, text: "Weekly job market trends and salary insights" },
                { icon: Users, text: "Exclusive access to hiring partner job openings" },
                { icon: BookOpen, text: "Free resources, tutorials, and career guides" },
              ].map((benefit, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                    <benefit.icon className="w-5 h-5 text-yellow-400" />
                  </div>
                  <span className="text-purple-100">{benefit.text}</span>
                </div>
              ))}
            </div>

            {/* Newsletter Form */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/70 h-12 rounded-xl"
                    required
                  />
                  <Button
                    type="submit"
                    className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 font-semibold px-8 py-3 rounded-xl h-12 transform hover:scale-105 transition-all duration-300"
                  >
                    {isSubscribed ? (
                      <>
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Subscribed!
                      </>
                    ) : (
                      <>
                        <Mail className="w-5 h-5 mr-2" />
                        Subscribe
                      </>
                    )}
                  </Button>
                </div>
                <p className="text-sm text-purple-200">
                  Join 50,000+ professionals. Unsubscribe anytime. No spam, ever.
                </p>
              </form>
            </div>
          </div>

          {/* Right Content - Newsletter Preview */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-3xl blur-2xl"></div>
            <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
              {/* Newsletter Preview */}
              <div className="bg-white rounded-2xl p-6 text-gray-900 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-sm">RK</span>
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">RKdemy TechSkills</div>
                      <div className="text-sm text-gray-500">Weekly Newsletter</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">This Week</div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900">🚀 This Week&apos;s Highlights</h3>

                  <div className="space-y-3">
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                      <div className="font-semibold text-blue-900 mb-1">New Job Openings</div>
                      <div className="text-sm text-blue-700">50+ positions at top companies</div>
                    </div>

                    <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                      <div className="font-semibold text-green-900 mb-1">Success Story</div>
                      <div className="text-sm text-green-700">Rahul got placed at Google with ₹25L package</div>
                    </div>

                    <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                      <div className="font-semibold text-purple-900 mb-1">Free Workshop</div>
                      <div className="text-sm text-purple-700">React.js Masterclass this Saturday</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <div className="text-sm text-gray-500 text-center">Read more in your inbox every Tuesday</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Stats */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">50K+</div>
            <div className="text-purple-200">Newsletter Subscribers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">95%</div>
            <div className="text-purple-200">Open Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">Weekly</div>
            <div className="text-purple-200">Fresh Content</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">100+</div>
            <div className="text-purple-200">Job Alerts/Month</div>
          </div>
        </div>
      </div>
    </section>
  )
}
