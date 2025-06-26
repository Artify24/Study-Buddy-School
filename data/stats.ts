export interface Stat {
  id: string
  value: string
  label: string
  color: string
  bgColor: string
}

export const stats: Stat[] = [
  {
    id: "students",
    value: "500K+",
    label: "Students",
    color: "text-white",
    bgColor: "bg-blue-500",
  },
  {
    id: "companies",
    value: "1200+",
    label: "Companies",
    color: "text-white",
    bgColor: "bg-green-500",
  },
  {
    id: "success",
    value: "95%",
    label: "Success Rate",
    color: "text-white",
    bgColor: "bg-orange-500",
  },
]

export const achievementStats = [
  {
    id: "youtube",
    value: "115000",
    label: "YouTube Subscribers",
    color: "text-red-600",
  },
  {
    id: "classes",
    value: "11223",
    label: "Classes Complete",
    color: "text-blue-600",
  },
  {
    id: "enrolled",
    value: "500000",
    label: "Students Enrolled",
    color: "text-green-600",
  },
  {
    id: "content",
    value: "47482",
    label: "Hours of Content",
    color: "text-purple-600",
  },
]
