import {
  ArrowLeft,
  Eye,
  Database,
  FileText,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Smartphone,
  Mail,
  Phone,
  Linkedin,
  Twitter,
  Instagram,
} from "lucide-react"
import Link from "next/link"
import { Switch } from "@/components/ui/switch"

export default function PrivacySecurityPage() {
  return (
    <div className="h-full bg-background overflow-y-auto modern-scrollbar">
      {/* Header */}
      <div className="bg-card px-4 py-4 border-b border-border flex items-center">
        <Link href="/more" className="mr-3">
          <ArrowLeft className="w-5 h-5 text-muted-foreground" />
        </Link>
        <h1 className="text-xl font-semibold text-foreground">Privacy & Security</h1>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Contact Information Privacy */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-3">Contact Information</h2>
          <div className="bg-card rounded-xl overflow-hidden border border-border">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center mr-3">
                    <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Email Address</span>
                    <p className="text-xs text-muted-foreground mt-1">Control who can see your email</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-muted-foreground mr-2">Public</span>
                  <Switch id="email-privacy" defaultChecked />
                </div>
              </div>
            </div>
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center mr-3">
                    <Phone className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Phone Number</span>
                    <p className="text-xs text-muted-foreground mt-1">Control who can see your phone</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-muted-foreground mr-2">Connections</span>
                  <Switch id="phone-privacy" />
                </div>
              </div>
            </div>
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center mr-3">
                    <Linkedin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">LinkedIn Profile</span>
                    <p className="text-xs text-muted-foreground mt-1">Control who can see your LinkedIn</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-muted-foreground mr-2">Public</span>
                  <Switch id="linkedin-privacy" defaultChecked />
                </div>
              </div>
            </div>
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-sky-500/10 rounded-full flex items-center justify-center mr-3">
                    <Twitter className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Twitter Profile</span>
                    <p className="text-xs text-muted-foreground mt-1">Control who can see your Twitter</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-muted-foreground mr-2">Public</span>
                  <Switch id="twitter-privacy" defaultChecked />
                </div>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-pink-500/10 rounded-full flex items-center justify-center mr-3">
                    <Instagram className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Instagram Profile</span>
                    <p className="text-xs text-muted-foreground mt-1">Control who can see your Instagram</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-muted-foreground mr-2">Connections</span>
                  <Switch id="instagram-privacy" />
                </div>
              </div>
            </div>
          </div>

          {/* Privacy Levels Explanation */}
          <div className="mt-3 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
            <h4 className="text-sm font-medium text-foreground mb-2">Privacy Levels</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>
                • <strong>Public:</strong> Visible to everyone
              </li>
              <li>
                • <strong>Connections:</strong> Only visible to your connections
              </li>
              <li>
                • <strong>Private:</strong> Only visible to you
              </li>
            </ul>
          </div>
        </div>

        {/* General Privacy Settings */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-3">General Privacy</h2>
          <div className="bg-card rounded-xl overflow-hidden border border-border">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center mr-3">
                    <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Profile Visibility</span>
                    <p className="text-xs text-muted-foreground mt-1">Control who can see your profile</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-muted-foreground mr-2">Public</span>
                  <Switch id="profile-visibility" defaultChecked />
                </div>
              </div>
            </div>
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center mr-3">
                    <Database className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Data Sharing</span>
                    <p className="text-xs text-muted-foreground mt-1">Allow anonymous usage data collection</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-muted-foreground mr-2">On</span>
                  <Switch id="data-sharing" defaultChecked />
                </div>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-amber-500/10 rounded-full flex items-center justify-center mr-3">
                    <ToggleLeft className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Activity Status</span>
                    <p className="text-xs text-muted-foreground mt-1">Show when you're active</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-muted-foreground mr-2">On</span>
                  <Switch id="activity-status" defaultChecked />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-3">Security</h2>
          <div className="bg-card rounded-xl overflow-hidden border border-border">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-purple-500/10 rounded-full flex items-center justify-center mr-3">
                    <ToggleRight className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Two-Factor Authentication</span>
                    <p className="text-xs text-muted-foreground mt-1">Add an extra layer of security</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-muted-foreground mr-2">Off</span>
                  <Switch id="two-factor" />
                </div>
              </div>
            </div>
            <Link
              href="/more/privacy/devices"
              className="flex items-center justify-between w-full p-4 text-left hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-indigo-500/10 rounded-full flex items-center justify-center mr-3">
                  <Smartphone className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <span className="font-medium text-foreground">Manage Devices</span>
                  <p className="text-xs text-muted-foreground mt-1">See where you're logged in</p>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Data Management */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-3">Data Management</h2>
          <div className="bg-card rounded-xl overflow-hidden border border-border">
            <Link
              href="/more/privacy/data-export"
              className="flex items-center justify-between w-full p-4 text-left hover:bg-secondary/50 transition-colors border-b border-border"
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center mr-3">
                  <FileText className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <span className="font-medium text-foreground">Export Data</span>
                  <p className="text-xs text-muted-foreground mt-1">Download a copy of your data</p>
                </div>
              </div>
            </Link>
            <Link
              href="/more/privacy/data-deletion"
              className="flex items-center justify-between w-full p-4 text-left hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-red-500/10 rounded-full flex items-center justify-center mr-3">
                  <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <span className="font-medium text-foreground">Delete Account</span>
                  <p className="text-xs text-muted-foreground mt-1">Permanently delete your account and data</p>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Privacy Policy */}
        <div className="mt-8 p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
          <h3 className="font-medium text-foreground mb-2">Privacy Policy</h3>
          <p className="text-sm text-muted-foreground mb-3">
            We take your privacy seriously. Read our privacy policy to understand how we collect, use, and protect your
            data.
          </p>
          <Link
            href="/more/privacy-policy"
            className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            Read Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  )
}
