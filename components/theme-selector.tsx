"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun, Laptop, Check } from "lucide-react"

const themeOptions = [
  {
    value: "light",
    label: "Light",
    icon: Sun,
    description: "Light mode for bright environments",
  },
  {
    value: "dark",
    label: "Dark",
    icon: Moon,
    description: "Dark mode for low-light environments",
  },
  {
    value: "system",
    label: "System",
    icon: Laptop,
    description: "Follow your device settings",
  },
]

export default function ThemeSelector() {
  const { theme, setTheme, systemTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Only render theme UI after client-side mount
  useEffect(() => {
    setMounted(true)
  }, [])

  // Server-side: render neutral loading state
  if (!mounted) {
    return (
      <div className="flex flex-col space-y-3">
        {themeOptions.map((option, index) => (
          <div key={index} className="flex items-center p-4 rounded-lg border border-gray-200 bg-white">
            <div className="w-10 h-10 rounded-full bg-gray-200 mr-4"></div>
            <div className="flex-1">
              <div className="h-4 bg-gray-200 rounded mb-2 w-20"></div>
              <div className="h-3 bg-gray-200 rounded w-32"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  // Client-side: render actual theme selector
  return (
    <div className="flex flex-col space-y-3">
      {themeOptions.map((option) => {
        const Icon = option.icon
        const isActive = theme === option.value

        return (
          <button
            key={option.value}
            className={`flex items-center p-4 rounded-lg border transition-all ${
              isActive ? "border-primary bg-primary/10" : "border-border hover:bg-secondary/50"
            }`}
            onClick={() => setTheme(option.value)}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
                isActive ? "bg-primary/20 text-primary" : "bg-secondary text-secondary-foreground"
              }`}
            >
              <Icon className="w-5 h-5" />
            </div>
            <div className="text-left flex-1">
              <div className={`font-medium ${isActive ? "text-primary" : "text-foreground"}`}>
                {option.label}
                {option.value === "system" && systemTheme && (
                  <span className="ml-2 text-xs opacity-75">({systemTheme})</span>
                )}
              </div>
              <div className="text-sm text-muted-foreground">{option.description}</div>
            </div>
            {isActive && (
              <div className="ml-auto">
                <Check className="w-5 h-5 text-primary" />
              </div>
            )}
          </button>
        )
      })}
    </div>
  )
}
