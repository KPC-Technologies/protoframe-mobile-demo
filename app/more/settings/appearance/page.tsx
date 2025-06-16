"use client"

import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import ThemeSelector from "@/components/theme-selector"
import { useAppearance } from "@/components/appearance-provider"

export default function AppearanceSettingsPage() {
  const { settings, updateSettings } = useAppearance()

  const handleTextSizeChange = (size: number) => {
    updateSettings({ textSize: size })
  }

  const handleMotionToggle = () => {
    updateSettings({ reduceMotion: !settings.reduceMotion })
  }

  const textSizeLabels = ["Extra Small", "Small", "Default", "Large", "Extra Large"]
  const currentSizeLabel = textSizeLabels[settings.textSize - 1]

  return (
    <div className="h-full bg-surface overflow-y-auto modern-scrollbar">
      {/* Header */}
      <div className="bg-card px-4 py-4 border-b border-border flex items-center">
        <Link href="/more" className="mr-3">
          <ChevronLeft className="w-5 h-5 text-muted-foreground" />
        </Link>
        <h1 className="text-xl font-semibold text-foreground">Appearance</h1>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-6">
          <h2 className="text-lg font-medium text-foreground mb-2">Theme</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Choose how ProtoFrame looks to you. Select a theme or sync with your system.
          </p>
          <ThemeSelector />
        </div>

        <div className="mt-8 mb-6">
          <h2 className="text-lg font-medium text-foreground mb-2">Text Size</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Adjust the size of text throughout the app. This setting only applies to the mobile app content.
          </p>
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">A</span>
              <input
                type="range"
                min="1"
                max="5"
                value={settings.textSize}
                onChange={(e) => handleTextSizeChange(Number(e.target.value))}
                className="mx-4 flex-1 accent-blue-500"
              />
              <span className="text-base font-medium text-muted-foreground">A</span>
            </div>
            <div className="text-center">
              <span className="text-xs text-muted-foreground">Current size: {currentSizeLabel}</span>
            </div>

            {/* Live Preview */}
            <div className="mt-4 p-3 bg-secondary/50 rounded-lg">
              <p className="text-xs text-muted-foreground mb-2">Preview:</p>
              <div
                style={{
                  fontSize: `calc(1rem * ${settings.textSize === 1 ? 0.75 : settings.textSize === 2 ? 0.875 : settings.textSize === 4 ? 1.125 : settings.textSize === 5 ? 1.25 : 1})`,
                }}
              >
                <h3
                  className="font-semibold mb-1 text-foreground"
                  style={{
                    fontSize: `calc(1.125rem * ${settings.textSize === 1 ? 0.75 : settings.textSize === 2 ? 0.875 : settings.textSize === 4 ? 1.125 : settings.textSize === 5 ? 1.25 : 1})`,
                  }}
                >
                  Sample Heading
                </h3>
                <p className="text-muted-foreground">
                  This is how text will appear in the mobile app with your current size setting.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 mb-4">
          <h2 className="text-lg font-medium text-foreground mb-2">Animations</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Control motion and animations in the mobile app. This setting only applies to the mobile app content.
          </p>
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground font-medium">Reduce motion</p>
                <p className="text-sm text-muted-foreground">Limit animations and transitions</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={settings.reduceMotion}
                  onChange={handleMotionToggle}
                />
                <div className="w-11 h-6 bg-secondary peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>

            {/* Animation Preview */}
            <div className="mt-4 p-3 bg-secondary/50 rounded-lg">
              <p className="text-xs text-muted-foreground mb-2">Preview:</p>
              <div className={`w-8 h-8 bg-blue-500 rounded-full ${settings.reduceMotion ? "" : "animate-pulse"}`}></div>
              <p className="text-xs text-muted-foreground mt-2">
                {settings.reduceMotion ? "Animations disabled" : "Animations enabled"}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 p-4 bg-primary/10 rounded-xl border border-primary/20">
          <p className="text-primary-foreground">
            <strong>Note:</strong> Text size and animation settings only apply to the mobile app content. The desktop
            layout will only reflect color theme changes.
          </p>
        </div>
      </div>
    </div>
  )
}
