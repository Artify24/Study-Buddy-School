import { TrendingUp } from "lucide-react"

export function AnnouncementBanner() {
  return (
    <div className="bg-gradient-to-r from-purple-100 to-blue-100 border-b border-purple-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-center space-x-2">
          <TrendingUp className="w-4 h-4 text-purple-600" />
          <span className="text-purple-700 font-medium text-sm">Join 500K+ Students Worldwide</span>
        </div>
      </div>
    </div>
  )
}
