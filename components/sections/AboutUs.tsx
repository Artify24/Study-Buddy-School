import { achievementStats } from "@/data/stats"

export function AboutUs() {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-600 to-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-6">LEARN WITH PASSION TO LIVE WITH PURPOSE</h2>
        <p className="text-xl text-purple-100 mb-12 max-w-3xl mx-auto">
          &quot;Embrace learning with passion to unlock your true potential and live a life driven by purpose and
          fulfillment.&quot;
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {achievementStats.map((stat) => (
            <div key={stat.id} className="text-center">
              <div className="text-4xl font-bold mb-2">{Number(stat.value).toLocaleString()}</div>
              <div className="text-purple-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
