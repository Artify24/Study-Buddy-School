import { type LucideIcon, Target, Lightbulb, Users, TrendingUp } from "lucide-react"

export interface Feature {
  id: string
  title: string
  description: string
  icon: LucideIcon
  color: string
}

export const features: Feature[] = [
  {
    id: "diverse-approach",
    title: "Diverse Approach",
    description: "Bridging talent & success with a diverse approach!",
    icon: Target,
    color: "text-blue-600",
  },
  {
    id: "expert-advice",
    title: "Expert Advice",
    description: "Get expert career guidance for your dream job!",
    icon: Lightbulb,
    color: "text-green-600",
  },
  {
    id: "professional-team",
    title: "Professional Team",
    description: "Our expert team connects you to top career opportunities!",
    icon: Users,
    color: "text-purple-600",
  },
  {
    id: "result-based",
    title: "Result Based",
    description: "Proven placements, real results—your success starts here!",
    icon: TrendingUp,
    color: "text-orange-600",
  },
]
