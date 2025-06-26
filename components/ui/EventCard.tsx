import type { Event } from "@/data/events"
import { Calendar, MapPin } from "lucide-react"

interface EventCardProps {
  event: Event
}

export function EventCard({ event }: EventCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">{event.type}</span>
        {event.isUpcoming && (
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">Upcoming</span>
        )}
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-3">{event.topic}</h3>
      <div className="space-y-2">
        <div className="flex items-center text-gray-600 text-sm">
          <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
          <span>{event.place}</span>
        </div>
        <div className="flex items-center text-gray-600 text-sm">
          <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
          <span>{event.date}</span>
        </div>
      </div>
    </div>
  )
}
