import type { Course } from "@/data/courses"
import { Button } from "@/components/ui/button"
import { Clock, Users, Star, ArrowRight, Zap } from "lucide-react"

interface CourseCardProps {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  const IconComponent = course.icon

  return (
    <div className="group bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-purple-200 relative overflow-hidden hover:scale-105">
      {/* Popular Badge */}
      {course.popular && (
        <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-gradient-to-r from-orange-400 to-red-500 text-white px-2 sm:px-3 py-1 rounded-full text-xs font-bold animate-pulse">
          🔥 Popular
        </div>
      )}

      {/* Course Icon & Rating */}
      <div className="flex items-center justify-between mb-4">
        <div
          className={`p-2 sm:p-3 rounded-xl ${course.color} bg-gray-50 group-hover: transition-all duration-300 hover:scale-110`}
        >
          <IconComponent className="w-6 h-6 sm:w-8 sm:h-8" />
        </div>
   
      </div>

      {/* Course Title */}
      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors line-clamp-2">
        {course.title}
      </h3>

      {/* Course Info */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500 mb-4">
        <div className="flex items-center space-x-1">
          <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>{course.duration}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Users className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="truncate">{course.level}</span>
        </div>
      </div>

      {/* Key Features */}
      <div className="space-y-2 mb-6">
        {course.features.slice(0, 3).map((feature, index) => (
          <div key={index} className="flex items-center space-x-2 text-xs sm:text-sm text-gray-600">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse flex-shrink-0"></div>
            <span className="truncate">{feature}</span>
          </div>
        ))}
      </div>

      {/* Pricing */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xl sm:text-2xl font-bold text-gray-900">{course.price}</span>
          <span className="text-sm sm:text-lg text-gray-500 line-through ml-2">{course.originalPrice}</span>
        </div>
        <div className="text-xs sm:text-sm text-green-600 font-semibold bg-green-50 px-2 py-1 rounded-full">
          💰 Save{" "}
          {Math.round(
            ((Number.parseInt(course.originalPrice.replace(/[^\d]/g, "")) -
              Number.parseInt(course.price.replace(/[^\d]/g, ""))) /
              Number.parseInt(course.originalPrice.replace(/[^\d]/g, ""))) *
              100,
          )}
          %
        </div>
      </div>

      {/* Enroll Button */}
      <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-2 sm:py-3 rounded-xl group-hover:scale-105 transition-all duration-300 text-sm sm:text-base">
        <Zap className="mr-2 w-3 h-3 sm:w-4 sm:h-4" />
        Enroll Now 🚀
        <ArrowRight className="ml-2 w-3 h-3 sm:w-4 sm:h-4" />
      </Button>
    </div>
  )
}
