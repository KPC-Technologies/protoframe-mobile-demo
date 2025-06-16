"use client"

import { ArrowLeft, Bell, MessageSquare, Users, Smartphone } from "lucide-react"
import Link from "next/link"
import { Switch } from "@/components/ui/switch"

export default function NotificationsPage() {
  return (
    <div className="h-full bg-background overflow-y-auto modern-scrollbar">
      {/* Header */}
      <div className="bg-card px-4 py-4 border-b border-border flex items-center">
        <Link href="/more" className="mr-3">
          <ArrowLeft className="w-5 h-5 text-muted-foreground" />
        </Link>
        <h1 className="text-xl font-semibold text-foreground">Notifications</h1>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Push Notifications */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-3">Push Notifications</h2>
          <div className="bg-card rounded-xl overflow-hidden border border-border">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center mr-3">
                    <Bell className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">All Notifications</span>
                    <p className="text-xs text-muted-foreground mt-1">Master toggle for all push notifications</p>
                  </div>
                </div>
                <Switch id="all-notifications" defaultChecked />
              </div>
            </div>
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center mr-3">
                    <MessageSquare className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Messages</span>
                    <p className="text-xs text-muted-foreground mt-1">New direct messages and replies</p>
                  </div>
                </div>
                <Switch id="message-notifications" defaultChecked />
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-purple-500/10 rounded-full flex items-center justify-center mr-3">
                    <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Connections</span>
                    <p className="text-xs text-muted-foreground mt-1">
                      New connection requests and networking opportunities
                    </p>
                  </div>
                </div>
                <Switch id="connection-notifications" defaultChecked />
              </div>
            </div>
          </div>
        </div>

        {/* Event Notifications */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-3">Events</h2>
          <div className="bg-card rounded-xl overflow-hidden border border-border">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-indigo-500/10 rounded-full flex items-center justify-center mr-3">
                    <Bell className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Event Reminders</span>
                    <p className="text-xs text-muted-foreground mt-1">Reminders for upcoming events you're attending</p>
                  </div>
                </div>
                <Switch id="event-reminders" defaultChecked />
              </div>
            </div>
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-teal-500/10 rounded-full flex items-center justify-center mr-3">
                    <Users className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Nearby Attendees</span>
                    <p className="text-xs text-muted-foreground mt-1">When people you might want to meet are nearby</p>
                  </div>
                </div>
                <Switch id="nearby-notifications" defaultChecked />
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-orange-500/10 rounded-full flex items-center justify-center mr-3">
                    <Bell className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Event Updates</span>
                    <p className="text-xs text-muted-foreground mt-1">Schedule changes and important announcements</p>
                  </div>
                </div>
                <Switch id="event-updates" defaultChecked />
              </div>
            </div>
          </div>
        </div>

        {/* Notification Schedule */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-3">Schedule</h2>
          <div className="bg-card rounded-xl overflow-hidden border border-border">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-violet-500/10 rounded-full flex items-center justify-center mr-3">
                    <Bell className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Do Not Disturb</span>
                    <p className="text-xs text-muted-foreground mt-1">Pause notifications during set hours</p>
                  </div>
                </div>
                <Switch id="do-not-disturb" />
              </div>
            </div>
            <div className="p-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Quiet Hours</span>
                  <span className="text-sm text-muted-foreground">10:00 PM - 8:00 AM</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Notifications will be silenced during these hours, but you'll still receive them.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Device Settings */}
        <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
          <div className="flex items-center mb-2">
            <Smartphone className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
            <h3 className="font-medium text-foreground">Device Settings</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Some notification settings are controlled by your device. Check your system settings for additional options.
          </p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors dark:bg-blue-500 dark:hover:bg-blue-600">
            Open System Settings
          </button>
        </div>
      </div>
    </div>
  )
}
