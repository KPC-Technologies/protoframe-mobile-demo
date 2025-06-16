import Link from "next/link"
import { Star, TrendingUp, Zap } from "lucide-react"
import type { Founder } from "../lib/data"

export default function FoundersSection({ founders }: { founders: Founder[] }) {
  const getSignalIcon = (type: Founder["signalType"]) => {
    switch (type) {
      case "hot":
        return <Zap className="w-3 h-3 text-red-500" />
      case "trending":
        return <TrendingUp className="w-3 h-3 text-blue-500" />
      case "rising":
        return <Star className="w-3 h-3 text-yellow-500" />
    }
  }

  const getSignalColor = (type: Founder["signalType"]) => {
    switch (type) {
      case "hot":
        return "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800"
      case "trending":
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800"
      case "rising":
        return "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-800"
    }
  }

  return (
    <div className="px-4 pb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold heading-contrast">Trending Founders</h3>
        <Link href="/founders" className="text-primary text-sm font-medium">
          See all
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {founders.map((founder) => (
          <Link
            key={founder.id}
            href={`/profile/${founder.id}`}
            className="bg-card rounded-xl p-4 text-left border border-border hover:border-gray-200 dark:hover:border-gray-700 transition-colors"
          >
            <div className="flex items-center space-x-3 mb-3">
              <img
                src={founder.avatar || "/placeholder.svg"}
                alt={founder.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm heading-contrast truncate">{founder.name}</h4>
                <p className="text-xs subheading-contrast truncate">{founder.title}</p>
              </div>
            </div>

            <p className="text-xs font-medium heading-contrast mb-2">{founder.company}</p>

            <div
              className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${getSignalColor(founder.signalType)}`}
            >
              {getSignalIcon(founder.signalType)}
              <span>{founder.signal}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
