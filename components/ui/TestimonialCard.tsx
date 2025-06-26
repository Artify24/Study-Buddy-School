import type { Testimonial } from "@/data/testimonials"
import Image from "next/image"
import { Quote } from "lucide-react"

interface TestimonialCardProps {
  testimonial: Testimonial
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <Quote className="w-8 h-8 text-purple-600" />
        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
          {testimonial.rating}
        </span>
      </div>
      <blockquote className="text-gray-700 mb-6 leading-relaxed text-sm">{testimonial.feedback}</blockquote>
      <div className="flex items-center">
        <Image
          src={testimonial.image || "/placeholder.svg"}
          alt={`${testimonial.name} avatar`}
          width={60}
          height={60}
          className="rounded-full mr-4"
        />
        <div>
          <div className="font-bold text-gray-900">{testimonial.name}</div>
          <div className="text-sm text-purple-600 font-medium">{testimonial.role}</div>
        </div>
      </div>
    </div>
  )
}
