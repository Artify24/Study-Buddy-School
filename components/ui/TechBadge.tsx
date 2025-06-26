import type { Technology } from "@/data/technologies"

interface TechBadgeProps {
  tech: Technology
}

export function TechBadge({ tech }: TechBadgeProps) {
  return (
    <div
      className={`${tech.bgColor} ${tech.color} w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg shadow-md`}
    >
      {tech.name}
    </div>
  )
}
