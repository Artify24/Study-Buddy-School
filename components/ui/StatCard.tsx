import type { Stat } from "@/data/stats"

interface StatCardProps {
  stat: Stat
}

export function StatCard({ stat }: StatCardProps) {
  return (
    <div className={`${stat.bgColor} rounded-2xl p-6 text-center shadow-lg`}>
      <div className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
      <div className={`text-sm ${stat.color} opacity-90`}>{stat.label}</div>
    </div>
  )
}
