import { type LucideIcon, Users, Briefcase, Award, MessageCircle, Building, Target } from "lucide-react"

export interface WhyChooseUsItem {
  id: string
  title: string
  description: string
  icon: LucideIcon
  color: string
}

export const whyChooseUsItems: WhyChooseUsItem[] = [
  {
    id: "expert-training",
    title: "Expert-Led Training",
    description: "Learn from industry experts with 13+ years of experience",
    icon: Users,
    color: "text-blue-600",
  },
  {
    id: "hands-on-projects",
    title: "Hands on Projects",
    description: "Work on real-world e-commerce, blog, and portfolio projects",
    icon: Briefcase,
    color: "text-green-600",
  },
  {
    id: "placement-support",
    title: "Placement Support",
    description: "100% guaranteed placement assistance with dedicated team",
    icon: Award,
    color: "text-purple-600",
  },
  {
    id: "soft-skills",
    title: "Soft Skill Training",
    description: "Communication and professional development training",
    icon: MessageCircle,
    color: "text-orange-600",
  },
  {
    id: "internship",
    title: "Internship Exposure",
    description: "Real industry experience through internship programs",
    icon: Building,
    color: "text-teal-600",
  },
  {
    id: "interview-prep",
    title: "Interview Preparation",
    description: "Mock interviews and HR round preparation",
    icon: Target,
    color: "text-red-600",
  },
]
