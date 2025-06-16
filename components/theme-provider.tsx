"use client"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { useEffect, useState } from "react"
import type React from "react"

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem={true}
      storageKey="protoframe-theme"
      disableTransitionOnChange={false}
      // Force immediate theme application
      forcedTheme={undefined}
    >
      {children}
    </NextThemesProvider>
  )
}
