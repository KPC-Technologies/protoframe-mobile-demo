"use client"

import { useEffect, useState } from "react"
import type { ReactNode } from "react"
import ContextualFeatures from "./contextual-features"
import BottomNavigation from "./bottom-navigation"
import TryDemoCard from "./try-demo-card"
import { useAppearance } from "./appearance-provider"

interface DeviceLayoutProps {
  children: ReactNode
}

export default function DeviceLayout({ children }: DeviceLayoutProps) {
  const [isMobile, setIsMobile] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const { setPhoneContext } = useAppearance()

  useEffect(() => {
    const checkDevice = () => {
      // Check both user agent and screen width
      const userAgent = navigator.userAgent
      const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i
      const isMobileUserAgent = mobileRegex.test(userAgent)
      const isNarrowScreen = window.innerWidth < 800

      // Consider it mobile if either user agent indicates mobile OR width is under 800px
      const isMobileDevice = isMobileUserAgent || isNarrowScreen

      setIsMobile(isMobileDevice)
      setIsLoaded(true)

      // Set phone context based on device type - phones get the content only
      setPhoneContext(isMobileDevice)
    }

    // Lock orientation to portrait on mobile devices
    const lockOrientation = () => {
      if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock("portrait-primary").catch(() => {
          // Try fallback portrait lock
          if (screen.orientation.lock) {
            screen.orientation.lock("portrait").catch(() => {
              // Orientation lock failed, but continue anyway
              console.log("Orientation lock not supported or failed")
            })
          }
        })
      }
    }

    // Handle window resize to re-check mobile status
    const handleResize = () => {
      checkDevice()
    }

    checkDevice()

    // Lock orientation if mobile
    if (isMobile) {
      lockOrientation()
    }

    // Listen for window resize to handle dynamic width changes
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [setPhoneContext, isMobile])

  // Show loading state until device detection is complete
  if (!isLoaded) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    )
  }

  // Mobile Layout - Just the content (phones get content only)
  if (isMobile) {
    return (
      <div className="h-screen bg-background flex flex-col">
        <div className="flex-1 min-h-0 phone-content-scrollable">{children}</div>
        <div className="flex-shrink-0">
          <BottomNavigation />
        </div>
      </div>
    )
  }

  // Desktop Layout with more visible but still elegant animation
  return (
    <div className="h-screen overflow-hidden relative">
      {/* More Visible Background Animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/80 to-background">
        {/* Primary larger orb with gradient and more visible movement */}
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-gradient-to-r from-primary/15 to-blue-500/15 rounded-full blur-3xl animate-gentle-float animate-soft-glow"></div>

        {/* Secondary orb with different timing */}
        <div
          className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] bg-gradient-to-r from-purple-500/10 to-primary/10 rounded-full blur-3xl animate-gentle-float animate-soft-glow"
          style={{ animationDelay: "-10s" }}
        ></div>

        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/10 via-transparent to-background/10"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full w-full p-4 sm:p-6 lg:p-8 xl:p-12">
        {/* Large Screen Layout (1200px+): demo_card | phone | key_features */}
        <div
          className="hidden xl:grid h-full w-full max-w-[1800px] mx-auto items-center justify-items-center gap-8 lg:gap-16 xl:gap-24 2xl:gap-32"
          style={{
            gridTemplateColumns: "minmax(0, 1fr) auto minmax(0, 1fr)",
            gridTemplateRows: "1fr",
            gridTemplateAreas: '"demo-card phone-container key-features"',
          }}
        >
          {/* Demo Card - Left */}
          <div
            className="flex flex-col justify-center w-full max-w-[400px] h-full px-4"
            style={{ gridArea: "demo-card" }}
          >
            <div className="flex items-center justify-center h-full">
              <div className="pr-4">
                <TryDemoCard />
              </div>
            </div>
          </div>

          {/* Phone Container - Center */}
          <div
            className="relative flex-shrink-0 flex items-center justify-center h-full"
            style={{ gridArea: "phone-container" }}
          >
            {/* Responsive Phone Structure - Reduced scale */}
            <div className="relative scale-70 sm:scale-75 lg:scale-80 xl:scale-90 2xl:scale-100">
              {/* Phone Body - 10% larger (374x748) */}
              <div className="relative w-[374px] h-[748px] bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900 rounded-[44px] shadow-2xl border border-gray-600/30">
                {/* Phone Depth/Side */}
                <div className="absolute -top-1 -left-1 w-[376px] h-[750px] bg-gradient-to-br from-gray-500 to-gray-700 rounded-[45px] -z-10 border border-gray-500/20"></div>

                {/* Screen Bezel - Slightly thinner bezel for more content space */}
                <div className="absolute inset-2.5 bg-black rounded-[36px] p-1 shadow-inner">
                  {/* Actual Screen Content */}
                  <div className="relative w-full h-full rounded-[32px] overflow-hidden bg-background">
                    <div className="h-full flex flex-col bg-background">
                      {/* Scrollable Content Area */}
                      <div className="flex-1 min-h-0 phone-content-scrollable">{children}</div>

                      {/* Fixed Bottom Navigation */}
                      <div className="flex-shrink-0">
                        <BottomNavigation />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phone Details */}
                {/* Notch with Camera and Speaker */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[132px] h-[33px] bg-black rounded-b-[22px] z-10 border-b border-gray-700">
                  {/* Camera */}
                  <div className="absolute top-[9px] right-[16px] w-[9px] h-[9px] bg-gray-900 rounded-full border border-gray-700">
                    <div className="absolute inset-[1.5px] bg-gray-800 rounded-full"></div>
                  </div>

                  {/* Speaker */}
                  <div className="absolute top-[13px] left-1/2 transform -translate-x-1/2 w-[55px] h-[4px] bg-gray-800 rounded-full border border-gray-700"></div>
                </div>

                {/* Side Buttons */}
                <div className="absolute top-[132px] -right-[2px] w-[4px] h-[66px] bg-gray-600 rounded-r-sm shadow-sm"></div>
                <div className="absolute top-[220px] -right-[2px] w-[4px] h-[66px] bg-gray-600 rounded-r-sm shadow-sm"></div>
                <div className="absolute top-[165px] -left-[2px] w-[4px] h-[88px] bg-gray-600 rounded-l-sm shadow-sm"></div>
              </div>

              {/* Enhanced Bottom Shadow */}
              <div className="absolute top-[760px] left-[11px] w-[330px] h-[33px] bg-black/50 blur-2xl rounded-full"></div>
              <div className="absolute top-[765px] left-[22px] w-[308px] h-[22px] bg-black/40 blur-xl rounded-full"></div>
              <div className="absolute top-[770px] left-[33px] w-[286px] h-[11px] bg-black/30 blur-lg rounded-full"></div>
            </div>
          </div>

          {/* Key Features - Right */}
          <div
            className="flex flex-col justify-center w-full max-w-[400px] h-full px-4"
            style={{ gridArea: "key-features" }}
          >
            <div className="max-h-[80vh] overflow-y-auto modern-scrollbar">
              <div className="pl-4">
                <ContextualFeatures />
              </div>
            </div>
          </div>
        </div>

        {/* Medium Screen Layout (under 1200px): 50/50 split using 6-column grid */}
        <div
          className="xl:hidden h-full w-full max-w-[1200px] mx-auto grid items-center justify-items-center gap-6"
          style={{
            gridTemplateColumns: "repeat(6, 1fr)",
            gridTemplateRows: "1fr 1fr",
            gridTemplateAreas: `
              "phone phone phone demo demo demo"
              "phone phone phone features features features"
            `,
          }}
        >
          {/* Phone Container - Left side, spans 3 columns and 2 rows (50%) */}
          <div
            className="relative flex-shrink-0 flex items-center justify-center h-full w-full"
            style={{ gridArea: "phone" }}
          >
            <div className="relative scale-65 sm:scale-70 md:scale-75">
              {/* Phone Body - 10% larger (374x748) */}
              <div className="relative w-[374px] h-[748px] bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900 rounded-[44px] shadow-2xl border border-gray-600/30">
                {/* Phone Depth/Side */}
                <div className="absolute -top-1 -left-1 w-[376px] h-[750px] bg-gradient-to-br from-gray-500 to-gray-700 rounded-[45px] -z-10 border border-gray-500/20"></div>

                {/* Screen Bezel */}
                <div className="absolute inset-2.5 bg-black rounded-[36px] p-1 shadow-inner">
                  {/* Actual Screen Content */}
                  <div className="relative w-full h-full rounded-[32px] overflow-hidden bg-background">
                    <div className="h-full flex flex-col bg-background">
                      {/* Scrollable Content Area */}
                      <div className="flex-1 min-h-0 phone-content-scrollable">{children}</div>

                      {/* Fixed Bottom Navigation */}
                      <div className="flex-shrink-0">
                        <BottomNavigation />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phone Details */}
                {/* Notch with Camera and Speaker */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[132px] h-[33px] bg-black rounded-b-[22px] z-10 border-b border-gray-700">
                  {/* Camera */}
                  <div className="absolute top-[9px] right-[16px] w-[9px] h-[9px] bg-gray-900 rounded-full border border-gray-700">
                    <div className="absolute inset-[1.5px] bg-gray-800 rounded-full"></div>
                  </div>

                  {/* Speaker */}
                  <div className="absolute top-[13px] left-1/2 transform -translate-x-1/2 w-[55px] h-[4px] bg-gray-800 rounded-full border border-gray-700"></div>
                </div>

                {/* Side Buttons */}
                <div className="absolute top-[132px] -right-[2px] w-[4px] h-[66px] bg-gray-600 rounded-r-sm shadow-sm"></div>
                <div className="absolute top-[220px] -right-[2px] w-[4px] h-[66px] bg-gray-600 rounded-r-sm shadow-sm"></div>
                <div className="absolute top-[165px] -left-[2px] w-[4px] h-[88px] bg-gray-600 rounded-l-sm shadow-sm"></div>
              </div>

              {/* Enhanced Bottom Shadow */}
              <div className="absolute top-[760px] left-[11px] w-[330px] h-[33px] bg-black/50 blur-2xl rounded-full"></div>
              <div className="absolute top-[765px] left-[22px] w-[308px] h-[22px] bg-black/40 blur-xl rounded-full"></div>
              <div className="absolute top-[770px] left-[33px] w-[286px] h-[11px] bg-black/30 blur-lg rounded-full"></div>
            </div>
          </div>

          {/* Demo Card - Top Right, spans 3 columns (50%) - Always fully visible */}
          <div className="w-full h-full px-4 flex items-center justify-center" style={{ gridArea: "demo" }}>
            <TryDemoCard />
          </div>

          {/* Key Features - Bottom Right, spans 3 columns (50%) - Can scroll */}
          <div className="w-full h-full px-4 overflow-y-auto modern-scrollbar" style={{ gridArea: "features" }}>
            <ContextualFeatures />
          </div>
        </div>
      </div>
    </div>
  )
}
