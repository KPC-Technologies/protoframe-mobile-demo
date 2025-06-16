"use client"

import { usePathname } from "next/navigation"
import { Shield, Fingerprint, Eye, Smartphone, WifiOff, QrCode, Zap } from "lucide-react"
import { useEffect, useState } from "react"
import type { Feature } from "@/types"
import { getFeatures } from "@/actions/feature-actions"

const iconMap = {
  shield: Shield,
  fingerprint: Fingerprint,
  eye: Eye,
  smartphone: Smartphone,
  "wifi-off": WifiOff,
  "qr-code": QrCode,
  zap: Zap,
}

export default function ContextualFeatures() {
  const pathname = usePathname()
  const [features, setFeatures] = useState<Feature[]>([])

  const getScreenFromPath = (path: string) => {
    if (path.includes("/search")) return "search"
    if (path.includes("/profile")) return "profile"
    if (path.includes("/messages")) return "messages"
    if (path.includes("/saved")) return "saved"
    if (path.includes("/connect")) return "connect"
    if (path.includes("/activity")) return "activity"
    if (path.includes("/more")) return "more"
    return "discover"
  }

  const currentScreen = getScreenFromPath(pathname)

  useEffect(() => {
    // Fetch features based on the current screen
    async function fetchFeatures() {
      try {
        const data = await getFeatures(currentScreen)
        setFeatures(data)
      } catch (error) {
        console.error("Failed to fetch features:", error)
        // Fallback to empty array
        setFeatures([])
      }
    }

    fetchFeatures()
  }, [currentScreen])

  return (
    <div className="flex flex-col">
      <div className="space-y-8">
        {features.map((feature, index) => {
          const IconComponent = iconMap[feature.icon as keyof typeof iconMap] || Smartphone

          return (
            <div
              key={`${currentScreen}-${index}`}
              className="card-interactive-layered rounded-xl p-6 transition-all duration-500 flex-shrink-0"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div
                  className={`w-12 h-12 ${feature.bgColor} rounded-full flex items-center justify-center transition-colors duration-500`}
                >
                  <IconComponent className={`w-6 h-6 ${feature.iconColor}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.subtitle}</p>
                </div>
              </div>
              <p className="text-sm text-foreground/80">{feature.description}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
