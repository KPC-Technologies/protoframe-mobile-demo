"use client"

import Image from "next/image"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

interface AppLogoProps {
  className?: string
  width?: number
  height?: number
}

export default function AppLogo({ className = "", width = 120, height = 40 }: AppLogoProps) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Show a neutral placeholder during SSR
  if (!mounted) {
    return <div className={`bg-gray-200 dark:bg-gray-700 rounded ${className}`} style={{ width, height }} />
  }

  // Use the new Connect logo for dark mode, original light logo for light mode
  const logoSrc = resolvedTheme === "dark" ? "/images/protoframe-connect.png" : "/images/protoframe-light.png"

  return (
    <Image
      src={logoSrc || "/placeholder.svg"}
      alt="ProtoFrame"
      width={width}
      height={height}
      className={`object-contain ${className}`}
      priority
    />
  )
}
