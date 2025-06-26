import { placementBenefits } from "@/data/placementBenefits"
import { PlacementBenefitCard } from "@/components/ui/PlacementBenefitCard"

export function PlacementBenefits() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Placement Benefits</h2>
          <p className="text-xl text-gray-600">Your gateway to career success</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {placementBenefits.map((benefit) => (
            <PlacementBenefitCard key={benefit.id} benefit={benefit} />
          ))}
        </div>
      </div>
    </section>
  )
}
