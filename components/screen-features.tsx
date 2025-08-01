"use client";

import { useEffect, useState } from "react";
import { useScreen } from "./screen-provider";
import { getData } from "@/lib/data";
import type { Feature } from "@/types";
import * as LucideIcons from "lucide-react";

// Default fallback icon
const DefaultIcon = LucideIcons.Smartphone;

export default function ScreenFeatures() {
  const { currentScreen } = useScreen();
  const [features, setFeatures] = useState<Feature[]>([]);

  // Function to get icon component dynamically
  const getIconComponent = (iconName: string) => {
    // Convert kebab-case to PascalCase for Lucide icon names
    const pascalCaseName = iconName
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("");

    // Try to get the icon from Lucide
    const IconComponent = (LucideIcons as any)[pascalCaseName];

    // Return the icon if found, otherwise return default
    return IconComponent || DefaultIcon;
  };

  useEffect(() => {
    async function loadFeatures() {
      try {
        const data = await getData(currentScreen);
        if (data && data.features) {
          setFeatures(data.features);
        } else {
          setFeatures([]);
        }
      } catch (error) {
        console.error("Failed to load features:", error);
        setFeatures([]);
      }
    }

    loadFeatures();
  }, [currentScreen]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Key Features
        </h2>
        <p className="text-muted-foreground">
          Everything you need to build your network
        </p>
      </div>

      <div className="space-y-4">
        {features.map((feature, index) => {
          const IconComponent = getIconComponent(feature.icon);

          return (
            <div
              key={index}
              className="bg-card border border-border rounded-lg p-4 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start space-x-3">
                <div
                  className={`flex-shrink-0 w-10 h-10 ${feature.bgColor} rounded-lg flex items-center justify-center`}
                >
                  <IconComponent className={`w-5 h-5 ${feature.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
