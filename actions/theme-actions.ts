"use server";

import type { Theme } from "@/types";

// Themes
export async function getThemes(): Promise<Theme[]> {
  const themes: Theme[] = [
    {
      id: "ai-infra",
      title: "AI Infra",
      description: "Building AI's backbone",
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      id: "founder-grit",
      title: "Founder Grit",
      description: "Stories of perseverance",
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      id: "solo-builders",
      title: "Solo Builders",
      description: "One-person companies",
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      id: "deep-tech",
      title: "Deep Tech",
      description: "Cutting-edge innovation",
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      id: "climate-tech",
      title: "Climate Tech",
      description: "Saving the planet",
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
    },
  ];

  return themes;
}
