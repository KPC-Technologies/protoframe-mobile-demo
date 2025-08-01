"use client";

import type { ReactNode } from "react";
import { memo, useEffect, useState } from "react";
import TryDemoCard from "./try-demo-card";
import Phone from "./phone";
import ContextualFeatures from "./contextual-features";
import BottomNavigation from "./bottom-navigation";

interface ProtoFrameMobileProps {
  children: ReactNode;
}

const ProtoFrameMobile = memo(function ProtoFrameMobile({
  children,
}: ProtoFrameMobileProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      // Check both user agent and screen width
      const userAgent = navigator.userAgent;
      const mobileRegex =
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
      const isMobileUserAgent = mobileRegex.test(userAgent);
      const isNarrowScreen = window.innerWidth < 800;

      // Consider it mobile if either user agent indicates mobile OR width is under 800px
      const isMobileDevice = isMobileUserAgent || isNarrowScreen;

      setIsMobile(isMobileDevice);
      setIsLoaded(true);
    };

    // Lock orientation to portrait on mobile devices
    const lockOrientation = () => {
      if (screen.orientation && (screen.orientation as any).lock) {
        (screen.orientation as any).lock("portrait-primary").catch(() => {
          // Try fallback portrait lock
          if ((screen.orientation as any).lock) {
            (screen.orientation as any).lock("portrait").catch(() => {
              // Orientation lock failed, but continue anyway
              console.log("Orientation lock not supported or failed");
            });
          }
        });
      }
    };

    // Handle window resize to re-check mobile status
    const handleResize = () => {
      checkDevice();
    };

    checkDevice();

    // Lock orientation if mobile
    if (isMobile) {
      lockOrientation();
    }

    // Listen for window resize to handle dynamic width changes
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobile]);

  // Show loading state until device detection is complete
  if (!isLoaded) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  // Mobile Layout - Just the content (phones get content only)
  if (isMobile) {
    return (
      <div className="h-screen bg-background flex flex-col">
        <div className="flex-1 min-h-0 phone-content-scrollable">
          {children}
        </div>
      </div>
    );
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
            <Phone>{children}</Phone>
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
            <Phone>{children}</Phone>
          </div>

          {/* Demo Card - Top Right, spans 3 columns (50%) - Always fully visible */}
          <div
            className="w-full h-full px-4 flex items-center justify-center"
            style={{ gridArea: "demo" }}
          >
            <TryDemoCard />
          </div>

          {/* Key Features - Bottom Right, spans 3 columns (50%) - Can scroll */}
          <div
            className="w-full h-full px-4 overflow-y-auto modern-scrollbar"
            style={{ gridArea: "features" }}
          >
            <ContextualFeatures />
          </div>
        </div>
      </div>
    </div>
  );
});

export default ProtoFrameMobile;
