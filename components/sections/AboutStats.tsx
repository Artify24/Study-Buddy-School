import { achievementStats } from "@/data/stats"

export function AboutStats() {
  return (
    <section className="py-20 bg-purple-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-white mb-12">Our Achievements</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {achievementStats.map((stat) => (
            <div key={stat.id} className="text-center">
              <div className="text-4xl font-bold text-white mb-2">
                {Number(stat.value).toLocaleString()}
                {stat.value.includes("+") && "+"}
              </div>
              <div className="text-purple-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
