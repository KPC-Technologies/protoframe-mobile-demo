"use client"

import type React from "react"
import { useEffect } from "react"
import { useAppearance, useAppearanceStyles } from "./appearance-provider"

interface PhoneWrapperProps {
  children: React.ReactNode
}

export default function PhoneWrapper({ children }: PhoneWrapperProps) {
  const { setPhoneContext } = useAppearance()
  const { motionClass, textSizeMultiplier } = useAppearanceStyles()

  useEffect(() => {
    setPhoneContext(true)
    return () => setPhoneContext(false)
  }, [setPhoneContext])

  // Apply text scaling via CSS custom property
  const textScaleStyle = {
    "--text-scale":
      textSizeMultiplier === -2
        ? "0.75"
        : textSizeMultiplier === -1
          ? "0.875"
          : textSizeMultiplier === 1
            ? "1.125"
            : textSizeMultiplier === 2
              ? "1.25"
              : "1",
  } as React.CSSProperties

  return (
    <div className={`phone-content h-full ${motionClass}`} style={textScaleStyle}>
      {children}
    </div>
  )
}
