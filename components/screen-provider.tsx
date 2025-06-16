"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

type ScreenType = "discover" | "search" | "saved" | "profile" | "messages" | "blank"

interface ScreenContextType {
  currentScreen: ScreenType
  setCurrentScreen: (screen: ScreenType) => void
}

const ScreenContext = createContext<ScreenContextType | undefined>(undefined)

export function ScreenProvider({ children }: { children: React.ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>("discover")

  return <ScreenContext.Provider value={{ currentScreen, setCurrentScreen }}>{children}</ScreenContext.Provider>
}

export function useScreen() {
  const context = useContext(ScreenContext)
  if (context === undefined) {
    throw new Error("useScreen must be used within a ScreenProvider")
  }
  return context
}
