"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Star, Plus, Search, Settings } from "lucide-react";

const tabs = [
  { id: "notes", path: "/", label: "Notes", icon: FileText },
  { id: "favorites", path: "/favorites", label: "Favorites", icon: Star },
  {
    id: "create",
    path: "/create",
    label: "Create",
    icon: Plus,
    isPrimary: true,
  },
  { id: "search", path: "/search", label: "Search", icon: Search },
  { id: "settings", path: "/settings", label: "Settings", icon: Settings },
];

export default function BottomNavigation() {
  const pathname = usePathname();

  return (
    <div className="h-16 w-full bg-card border-t border-border px-1 py-1 safe-area-pb z-10 bottom-navigation">
      <div className="flex justify-between items-center h-full">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          const isActive =
            (tab.path === "/" && (pathname === "/" || pathname === "/notes")) ||
            (tab.path !== "/" && pathname.startsWith(tab.path));

          // Create button is larger and more prominent
          if (tab.isPrimary) {
            return (
              <Link
                key={tab.id}
                href={tab.path}
                className="flex flex-col items-center -mt-5 relative px-2"
              >
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-md
                  ${isActive ? "bg-primary" : "bg-primary/90"}`}
                >
                  <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 text-primary-foreground" />
                </div>
                <span
                  className={`text-xs font-medium mt-1 ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {tab.label}
                </span>
              </Link>
            );
          }

          // Regular navigation buttons
          return (
            <Link
              key={tab.id}
              href={tab.path}
              className={`flex flex-col items-center py-1 px-2 flex-1 transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <IconComponent
                className={`w-5 h-5 ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              />
              <span
                className={`text-xs font-medium mt-1 ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
