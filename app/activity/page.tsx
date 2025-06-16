import { getActivities } from "@/actions/activity-actions"
import { Bell, ThumbsUp, MessageCircle, UserPlus, Star } from "lucide-react"

export default async function ActivityPage() {
  const activities = await getActivities()

  // Map icon strings to Lucide React components
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "thumbs-up":
        return ThumbsUp
      case "message-circle":
        return MessageCircle
      case "user-plus":
        return UserPlus
      case "star":
        return Star
      default:
        return Bell
    }
  }

  return (
    <div className="h-full bg-background overflow-y-auto modern-scrollbar">
      {/* Header */}
      <div className="bg-card px-4 py-3 border-b border-border">
        <h1 className="text-2xl font-bold text-foreground">Activity</h1>
      </div>

      {/* Activity Feed */}
      <div className="p-4">
        {activities.length > 0 ? (
          <div className="space-y-3">
            {activities.map((activity) => {
              const IconComponent = getIconComponent(activity.icon)

              return (
                <div
                  key={activity.id}
                  className="bg-card rounded-xl p-4 border border-border hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-start space-x-3">
                    <div className={`${activity.iconBg} p-2 rounded-full`}>
                      <IconComponent className={`w-4 h-4 ${activity.iconColor}`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <img
                            src={activity.user.avatar || "/placeholder.svg"}
                            alt={activity.user.name}
                            className="w-6 h-6 rounded-full object-cover"
                          />
                          <span className="font-medium text-sm text-foreground">{activity.user.name}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{activity.time}</span>
                      </div>
                      <p className="text-sm text-foreground/80 mt-1">{activity.content}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Bell className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">No activity yet</h2>
            <p className="text-muted-foreground max-w-xs">
              Your recent interactions and notifications will appear here
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
