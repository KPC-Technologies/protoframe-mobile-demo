import { LogOut, ChevronRight, User, Bell, Moon, Shield } from "lucide-react"
import Link from "next/link"

export default async function MorePage() {
  return (
    <div className="h-full bg-background overflow-y-auto modern-scrollbar">
      {/* Header */}
      <div className="bg-card px-4 py-3 border-b border-border">
        <h1 className="text-2xl font-bold text-foreground">More</h1>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* User Profile Summary */}
        <div className="bg-card rounded-xl p-4 border border-border">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Guest User</h2>
              <p className="text-sm text-muted-foreground">Sign in to access all features</p>
              <Link href="/profile/me" className="text-sm text-primary font-medium mt-1 inline-block">
                View Profile
              </Link>
            </div>
          </div>
        </div>

        {/* Account Settings */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-3">Account</h2>
          <div className="bg-card rounded-xl overflow-hidden border border-border">
            <Link
              href="/more/notifications"
              className="flex items-center justify-between w-full p-4 text-left hover:bg-secondary/50 transition-colors border-b border-border"
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-amber-500/10 rounded-full flex items-center justify-center mr-3">
                  <Bell className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <span className="font-medium text-foreground">Notifications</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
            <Link
              href="/more/privacy"
              className="flex items-center justify-between w-full p-4 text-left hover:bg-secondary/50 transition-colors border-b border-border"
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-red-500/10 rounded-full flex items-center justify-center mr-3">
                  <Shield className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <span className="font-medium text-foreground">Privacy & Security</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
            <Link
              href="/more/settings/appearance"
              className="flex items-center justify-between w-full p-4 text-left hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-purple-500/10 rounded-full flex items-center justify-center mr-3">
                  <Moon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="font-medium text-foreground">Appearance</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
          </div>
        </div>

        {/* About */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-3">About</h2>
          <div className="bg-card rounded-xl overflow-hidden border border-border">
            <Link
              href="/more/about"
              className="flex items-center justify-between w-full p-4 text-left hover:bg-secondary/50 transition-colors border-b border-border"
            >
              <span className="font-medium text-foreground">About ProtoFrame</span>
              <span className="text-sm text-muted-foreground">v1.0.0</span>
            </Link>
            <Link
              href="/more/terms"
              className="flex items-center justify-between w-full p-4 text-left hover:bg-secondary/50 transition-colors border-b border-border"
            >
              <span className="font-medium text-foreground">Terms of Service</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
            <Link
              href="/more/privacy-policy"
              className="flex items-center justify-between w-full p-4 text-left hover:bg-secondary/50 transition-colors"
            >
              <span className="font-medium text-foreground">Privacy Policy</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
          </div>
        </div>

        {/* Sign Out Button */}
        <button className="w-full flex items-center justify-center space-x-2 p-4 bg-secondary rounded-xl text-secondary-foreground font-medium">
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>

        {/* App Version */}
        <div className="text-center">
          <p className="text-xs text-muted-foreground">ProtoFrame v1.0.0</p>
        </div>
      </div>
    </div>
  )
}
