import type { Stat } from "@/data/stats"

export function getStatsByCategory(stats: Stat[], category?: string): Stat[] {
  if (!category) return stats

  return stats.filter((stat) => stat.label.toLowerCase().includes(category.toLowerCase()))
}

export function formatStatValue(value: string): string {
  // Remove any existing formatting and reformat
  const numericValue = value.replace(/[^\d.]/g, "")
  const num = Number.parseFloat(numericValue)

  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M+`
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(0)}K+`
  }

  return value
}

export function getHighlightedStats(stats: Stat[], count = 3): Stat[] {
  return stats.slice(0, count)
}
