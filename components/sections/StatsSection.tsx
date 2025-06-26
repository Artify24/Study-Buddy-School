import { achievementStats } from "@/data/stats"
import { Users, PlayCircle, TrendingUp, Clock } from "lucide-react"

const icons = [Users, PlayCircle, TrendingUp, Clock]

export function StatsSection() {
  return (
    <section className="py-20 bg-purple-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">LEARN WITH PASSION TO LIVE WITH PURPOSE</h2>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            &quot;Embrace learning with passion to unlock your true potential and live a life driven by purpose and
            fulfillment.&quot;
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {achievementStats.map((stat, index) => {
            const IconComponent = icons[index]
            return (
              <div key={stat.id} className="text-center">
                <div className="bg-white/10 rounded-2xl p-8 hover:bg-white/20 transition-colors">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">
                    {Number(stat.value).toLocaleString()}
                    {stat.value.includes("+") && "+"}
                  </div>
                  <div className="text-purple-200">{stat.label}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
