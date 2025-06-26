import type { WhyChooseUsItem } from "@/data/whyChooseUs"

interface WhyChooseCardProps {
  item: WhyChooseUsItem
}

export function WhyChooseCard({ item }: WhyChooseCardProps) {
  const IconComponent = item.icon

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
      <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gray-50 mb-4 ${item.color}`}>
        <IconComponent className="w-7 h-7" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
      <p className="text-gray-600 leading-relaxed text-sm">{item.description}</p>
    </div>
  )
}
