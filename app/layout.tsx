import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ScreenProvider } from "../components/screen-provider"
import { AppearanceProvider } from "../components/appearance-provider"
import { FrontlineProvider } from "../contexts/frontline-provider"
import DeviceLayout from "../components/device-layout"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ProtoFrame - Founder Discovery",
  description: "Discover and connect with inspiring founders and their stories",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <FrontlineProvider>
            <AppearanceProvider>
              <ScreenProvider>
                <DeviceLayout>{children}</DeviceLayout>
              </ScreenProvider>
            </AppearanceProvider>
          </FrontlineProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
