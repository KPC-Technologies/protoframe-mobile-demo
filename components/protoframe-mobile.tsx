"use client";

import type { ReactNode } from "react";
import { memo, useEffect, useState } from "react";
import TryDemoCard from "./try-demo-card";
import Phone from "./phone";
import ContextualFeatures from "./contextual-features";

interface ProtoFrameMobileProps {
  children: ReactNode;
}

const ProtoFrameMobile = memo(function ProtoFrameMobile({
  children,
}: ProtoFrameMobileProps) {
  const [showAnimations, setShowAnimations] = useState(false);

  // Defer heavy animations until after initial render
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAnimations(true);
    }, 500); // Increased delay for better performance
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="h-screen overflow-hidden relative"
      style={{ contain: "layout style paint" }}
    >
      {/* Background Animation - Deferred and Simplified */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/80 to-background">
        {showAnimations && (
          <>
            <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-gradient-to-r from-primary/15 to-blue-500/15 rounded-full blur-3xl animate-gentle-float animate-soft-glow"></div>
            <div
              className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] bg-gradient-to-r from-purple-500/10 to-primary/10 rounded-full blur-3xl animate-gentle-float animate-soft-glow"
              style={{ animationDelay: "-10s" }}
            ></div>
          </>
        )}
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
