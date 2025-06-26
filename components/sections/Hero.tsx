"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import {  Star, Users, Award } from "lucide-react";
import { CodeEditor } from "@/components/ui/CodeEditor";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentText, setCurrentText] = useState(0);

  const heroTexts = [
    "Launch Your Tech Career",
    "Master In-Demand Skills",
    "Secure Your Dream Job",
    "Transform Your Future",
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % heroTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [heroTexts.length]);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-purple-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-16 w-48 h-48 bg-blue-100/40 rounded-full blur-2xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-16" >
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          {/* Left Content */}
          <div
            className={`space-y-8 transform transition-all duration-1000 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-10 opacity-0"
            }`}
          >
            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-3">
              <Badge className="bg-white text-purple-700 border-purple-200 px-4 py-2 shadow-sm cursor-default hover:bg-purple-50">
                <Star className="w-4 h-4 text-yellow-500 mr-2" />
                4.9 Rating
              </Badge>

              <Badge className="bg-white text-blue-700 border-blue-200 px-4 py-2 shadow-sm cursor-default hover:bg-purple-50">
                <Users className="w-4 h-4 text-blue-500 mr-2" />
                500K+ Students
              </Badge>
              <Badge className="bg-white text-green-700 border-green-200 px-4 py-2 shadow-sm cursor-default hover:bg-purple-50">
                <Award className="w-4 h-4 text-green-500 mr-2" />
                Since 2010
              </Badge>
            </div>

            {/* Main Headline */}
            <div className="space-y-6">
              <div className="space-y-4">
                <p className="text-purple-600 font-semibold text-lg">
                  Transform Your Career 
                </p>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  <span
                    className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
                    key={currentText}
                  >
                    {heroTexts[currentText]}
                  </span>
                </h1>
              </div>

              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Join India&apos;s leading tech education platform with{" "}
                <span className="font-semibold text-purple-600">
                  100% job guarantee
                </span>
                ,{" "}
                <span className="font-semibold text-blue-600">
                  expert mentorship
                </span>
                , and{" "}
                <span className="font-semibold text-green-600">
                  industry partnerships
                </span>
                .
              </p>
            </div>

            {/* Key Benefits */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 shadow-lg">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700 font-medium">
                    100% Job Guarantee
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700 font-medium">
                    Industry Partnerships
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-gray-700 font-medium">
                    Live Projects
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-700 font-medium">
                    Expert Mentors
                  </span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <span className="group-hover:scale-110 transition-transform duration-300">Start Learning Today</span>
              </a>
              <a
                href="/features"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-indigo-600 border-2 border-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all duration-300 group"
              >
                <span className="group-hover:scale-110 transition-transform duration-300">Explore Courses</span>
              </a>
            </div>

            {/* Social Proof */}
            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">500K+</div>
                <div className="text-sm text-gray-600">Students Placed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">1200+</div>
                <div className="text-sm text-gray-600">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">95%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right Content - Code Editor */}
          <div
            className={`relative transform transition-all duration-1000 delay-300 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
          >
            <div className="relative">
              {/* Code Editor Component */}
              <CodeEditor />

              {/* Floating Success Badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-4 shadow-xl text-white text-center animate-bounce-gentle">
                <div className="text-sm font-bold">100%</div>
                <div className="text-xs">Job Guarantee</div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">95%</div>
                  <div className="text-xs text-gray-600">Success Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
