export interface Course {
  id: string
  title: string
  description: string
  duration: string
  level: string
  technologies: string[]
}

export function filterCoursesByLevel(courses: Course[], level: string): Course[] {
  return courses.filter((course) => course.level.toLowerCase() === level.toLowerCase())
}

export function searchCourses(courses: Course[], query: string): Course[] {
  const lowercaseQuery = query.toLowerCase()

  return courses.filter(
    (course) =>
      course.title.toLowerCase().includes(lowercaseQuery) ||
      course.description.toLowerCase().includes(lowercaseQuery) ||
      course.technologies.some((tech) => tech.toLowerCase().includes(lowercaseQuery)),
  )
}

export function getRecommendedCourses(courses: Course[], userLevel: string): Course[] {
  // Logic to recommend courses based on user level
  const levelPriority = {
    beginner: ["beginner", "intermediate"],
    intermediate: ["intermediate", "advanced"],
    advanced: ["advanced", "expert"],
  }

  const relevantLevels = levelPriority[userLevel as keyof typeof levelPriority] || ["beginner"]

  return courses.filter((course) => relevantLevels.includes(course.level.toLowerCase()))
}
