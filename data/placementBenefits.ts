import { type LucideIcon, Building2, Calendar, Users2, Share2, CheckCircle, UserCheck } from "lucide-react"

export interface PlacementBenefit {
  id: string
  title: string
  description: string
  icon: LucideIcon
  color: string
}

export const placementBenefits: PlacementBenefit[] = [
  {
    id: "companies",
    title: "1200+ Company Hiring",
    description: "Access to our vast network of hiring partners",
    icon: Building2,
    color: "text-blue-600",
  },
  {
    id: "openings",
    title: "100+ Monthly Job Openings",
    description: "Fresh opportunities every month",
    icon: Calendar,
    color: "text-green-600",
  },
  {
    id: "team",
    title: "Dedicated Placement Team",
    description: "Expert team focused on your career success",
    icon: Users2,
    color: "text-purple-600",
  },
  {
    id: "daily-jobs",
    title: "Job opening Shared Everyday",
    description: "Daily updates on new opportunities",
    icon: Share2,
    color: "text-orange-600",
  },
  {
    id: "assistance",
    title: "100% Placement Assistance",
    description: "Complete support until you get placed",
    icon: CheckCircle,
    color: "text-teal-600",
  },
  {
    id: "counseling",
    title: "Career Counseling",
    description: "Personalized career guidance and mentoring",
    icon: UserCheck,
    color: "text-red-600",
  },
]
