"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, memo, useMemo } from "react";
import type { Feature } from "@/types";
import { getData } from "@/lib/data";
import * as LucideIcons from "lucide-react";

// Default fallback icon
const DefaultIcon = LucideIcons.Smartphone;

// Memoized icon component to prevent re-renders
const IconComponent = memo(function IconComponent({
  iconName,
  className,
}: {
  iconName: string;
  className: string;
}) {
  const Icon = useMemo(() => {
    // Convert kebab-case to PascalCase for Lucide icon names
    const pascalCaseName = iconName
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("");

    // Try to get the icon from Lucide
    const IconComponent = (LucideIcons as any)[pascalCaseName];

    // Return the icon if found, otherwise return default
    return IconComponent || DefaultIcon;
  }, [iconName]);

  return <Icon className={className} />;
});

const ContextualFeatures = memo(function ContextualFeatures() {
  const pathname = usePathname();
  const [features, setFeatures] = useState<Feature[]>([]);

  const currentScreen = useMemo(() => {
    // Remove leading slash and get the first segment
    const segments = pathname.split("/").filter(Boolean);
    return segments[0] || "notes"; // Default to notes if no path (root page)
  }, [pathname]);

  useEffect(() => {
    let isMounted = true;

    // Fetch features based on the current screen
    async function fetchFeatures() {
      if (!isMounted) return;

      try {
        const data = await getData(currentScreen);
        if (isMounted) {
          if (data && data.features) {
            setFeatures(data.features);
          } else {
            // Fallback feature when none are available
            setFeatures([
              {
                icon: "zap",
                bgColor: "bg-blue-500/10",
                iconColor: "text-blue-600 dark:text-blue-400",
                title: "Presentation Ready",
                subtitle: "Demo-ready screens",
                description:
                  "Every screen feels like a finished product, even in early prototypes clean layouts, smooth transitions make presenting effortless.",
              },
            ]);
          }
        }
      } catch (error) {
        console.error("Failed to fetch features:", error);
        if (isMounted) {
          // Fallback feature when error occurs
          setFeatures([
            {
              icon: "zap",
              bgColor: "bg-blue-500/10",
              iconColor: "text-blue-600 dark:text-blue-400",
              title: "Presentation-ready by default",
              subtitle: "Demo-ready screens",
              description:
                "Are designed to demo well — every screen feels like a finished product, even during prototyping.",
            },
          ]);
        }
      }
    }

    fetchFeatures();

    return () => {
      isMounted = false;
    };
  }, [currentScreen]);

  return (
    <div className="flex flex-col w-full mx-auto">
      <div className="space-y-8">
        {features.map((feature, index) => (
          <div
            key={`${currentScreen}-${index}`}
            className="card-interactive-layered rounded-xl p-6 transition-all duration-500 flex-shrink-0"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div
                className={`w-12 h-12 ${feature.bgColor} rounded-full flex items-center justify-center transition-colors duration-500`}
              >
                <IconComponent
                  iconName={feature.icon}
                  className={`w-6 h-6 ${feature.iconColor}`}
                />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.subtitle}
                </p>
              </div>
            </div>
            <p className="text-sm text-foreground/80">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
});

export default ContextualFeatures;
