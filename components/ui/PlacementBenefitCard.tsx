import type { PlacementBenefit } from "@/data/placementBenefits"

interface PlacementBenefitCardProps {
  benefit: PlacementBenefit
}

export function PlacementBenefitCard({ benefit }: PlacementBenefitCardProps) {
  const IconComponent = benefit.icon

  return (
    <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gray-50 mb-3 ${benefit.color}`}>
        <IconComponent className="w-6 h-6" />
      </div>
      <h4 className="text-base font-semibold text-gray-900 mb-2">{benefit.title}</h4>
      <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
    </div>
  )
}
