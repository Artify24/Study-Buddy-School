"use client"

import type React from "react"

import { TextReveal } from "@/components/sections/text-reveal"
export function CallToAction() {
  return (
   <section className="py-24 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <TextReveal
              text="Ready to Transform Your Career?"
              className="text-4xl lg:text-5xl font-bold mb-6 text-white"
            />
            <p className="text-xl text-white/90 mb-12 leading-relaxed max-w-2xl mx-auto">
              Join thousands of students who are already building their dream careers with RKdemy TechSkills. Start your
              journey today!
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-12 py-4 text-lg font-semibold text-indigo-600 bg-white rounded-xl hover:bg-gray-50 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group"
              >
                <span className="group-hover:scale-110 transition-transform duration-300">Start Your Journey</span>
              </a>
              <a
                href="/about"
                className="inline-flex items-center justify-center px-12 py-4 text-lg font-semibold text-white border-2 border-white rounded-xl hover:bg-white hover:text-indigo-600 hover:scale-105 transition-all duration-300 group"
              >
                <span className="group-hover:scale-110 transition-transform duration-300">Learn More About Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
  )
}
