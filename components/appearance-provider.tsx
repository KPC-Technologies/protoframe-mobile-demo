"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface AppearanceSettings {
  textSize: number
  reduceMotion: boolean
}

interface AppearanceContextType {
  settings: AppearanceSettings
  updateSettings: (settings: Partial<AppearanceSettings>) => void
  isPhoneContext: boolean
  setPhoneContext: (isPhone: boolean) => void
}

const AppearanceContext = createContext<AppearanceContextType | undefined>(undefined)

export function AppearanceProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AppearanceSettings>({
    textSize: 3, // Default size (1-5 scale)
    reduceMotion: false,
  })
  const [isPhoneContext, setPhoneContext] = useState(false)

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem("appearance-settings")
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings)
        setSettings(parsed)
      } catch (error) {
        console.error("Failed to parse appearance settings:", error)
      }
    }
  }, [])

  // Save settings to localStorage when they change
  useEffect(() => {
    localStorage.setItem("appearance-settings", JSON.stringify(settings))
  }, [settings])

  // Apply CSS custom properties when settings change
  useEffect(() => {
    const textScale =
      settings.textSize === 1
        ? 0.75
        : settings.textSize === 2
          ? 0.875
          : settings.textSize === 4
            ? 1.125
            : settings.textSize === 5
              ? 1.25
              : 1

    document.documentElement.style.setProperty("--text-scale", textScale.toString())

    if (settings.reduceMotion) {
      document.documentElement.classList.add("motion-reduce")
    } else {
      document.documentElement.classList.remove("motion-reduce")
    }
  }, [settings])

  const updateSettings = (newSettings: Partial<AppearanceSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }))
  }

  return (
    <AppearanceContext.Provider
      value={{
        settings,
        updateSettings,
        isPhoneContext,
        setPhoneContext,
      }}
    >
      {children}
    </AppearanceContext.Provider>
  )
}

export function useAppearance() {
  const context = useContext(AppearanceContext)
  if (context === undefined) {
    throw new Error("useAppearance must be used within an AppearanceProvider")
  }
  return context
}

export function useAppearanceStyles() {
  const { settings } = useAppearance()

  const textSizeMultiplier = settings.textSize - 3 // Convert 1-5 scale to -2 to +2
  const motionClass = settings.reduceMotion ? "motion-reduce" : ""

  return {
    textSizeMultiplier,
    motionClass,
  }
}
