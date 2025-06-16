import { headers } from "next/headers"

export function isMobileDevice(): boolean {
  const headersList = headers()
  const userAgent = headersList.get("user-agent") || ""

  const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i
  return mobileRegex.test(userAgent)
}

export function getDeviceType(): "mobile" | "desktop" {
  return isMobileDevice() ? "mobile" : "desktop"
}
