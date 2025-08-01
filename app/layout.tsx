import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ScreenProvider } from "../components/screen-provider";
import { AppearanceProvider } from "../components/appearance-provider";
import { FrontlineProvider } from "../contexts/frontline-provider";
import ProtoFrameMobile from "@/components/protoframe-mobile";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ProtoFrame - Founder Discovery",
  description: "Discover and connect with inspiring founders and their stories",
  generator: "v0.dev",
  viewport:
    "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <FrontlineProvider>
          <AppearanceProvider>
            <ScreenProvider>
              <ProtoFrameMobile>{children}</ProtoFrameMobile>
            </ScreenProvider>
          </AppearanceProvider>
        </FrontlineProvider>
      </body>
    </html>
  );
}
