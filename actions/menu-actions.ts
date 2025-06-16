"use server";

import type { MenuItem } from "@/types";

// Menu Items
export async function getMenuItems(): Promise<MenuItem[]> {
  const menuItems: MenuItem[] = [
    {
      id: "appearance",
      label: "Appearance",
      icon: "moon",
      path: "/more/settings/appearance",
      iconBg: "bg-purple-500/10",
      iconColor: "text-purple-600 dark:text-purple-400",
      showChevron: true,
    },
    {
      id: "settings",
      label: "Settings",
      icon: "settings",
      path: "/settings",
      iconBg: "bg-secondary",
      iconColor: "text-secondary-foreground",
    },
    {
      id: "privacy",
      label: "Privacy & Security",
      icon: "shield",
      path: "/privacy",
      iconBg: "bg-red-500/10",
      iconColor: "text-red-600 dark:text-red-400",
    },
  ];

  return menuItems;
}
