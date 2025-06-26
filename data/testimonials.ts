export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  feedback: string
  rating: string
  image: string
}

export const testimonials: Testimonial[] = [
  {
    id: "shravan",
    name: "SHRAVAN C.",
    role: "JAVA DEVELOPER",
    company: "Tech Company",
    feedback:
      "I had a fantastic experience with RKDEMY TECHSKILLS. The Java training was really detailed, hands-on projects, and mentorship by experts. The placement team was very supportive, and within weeks of finishing the course, I got placed as a Java developer. Highly recommended!",
    rating: "Great Support Team",
    image: "/images/cand1.png?height=200&width=200",
  },
  {
    id: "tejal",
    name: "TEJAL P.",
    role: "PYTHON DEVELOPER",
    company: "Software Solutions",
    feedback:
      "Joining TECHSKILLS was a life-changing experience! The Python training was exceptionally powerful, combining in-depth knowledge, real-world projects, and unmatched guidance. Thanks to highly dedicated placement team, I secured a Python developer role swiftly. Very powerful and recommended!",
    rating: "Very Powerful",
    image: "/images/cad2.png?height=200&width=200",
  },
  {
    id: "ashutosh",
    name: "ASHUTOSH K.",
    role: "FULL STACK DEVELOPER",
    company: "Digital Agency",
    feedback:
      "The service at RKDEMY_TECHSKILLS is absolutely outstanding! Their training programs are designed with real-world projects, and the placement team works tirelessly to ensure every student finds the right opportunity. Thanks to their excellent support, I landed my dream job. Highly recommended!",
    rating: "Excellent Service",
    image: "/images/cad3.png?height=200&width=200",
  },
]
