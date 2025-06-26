import { courses } from "@/data/courses"
import { CourseCard } from "@/components/ui/CourseCard"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen } from "lucide-react"
import Link from "next/link"

export function CoursesPreview() {
  const featuredCourses = courses.slice(0, 3)

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <BookOpen className="w-8 h-8 text-purple-600" />
            <span className="text-purple-600 font-semibold text-lg">Our Courses</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Learning Path</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive courses designed by industry experts to make you job-ready with hands-on projects and
            real-world experience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {featuredCourses.map((course, index) => (
            <div
              key={course.id}
              className="transform hover:scale-105 transition-all duration-300"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 200}ms both`,
              }}
            >
              <CourseCard course={course} />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/courses">
            <Button className="group bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
              View All Courses
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
