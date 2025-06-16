"use server";

import type { HeroCard } from "@/types";

// Hero Cards
export async function getHeroCards(): Promise<HeroCard[]> {
  const heroCards: HeroCard[] = [
    {
      id: "1",
      title: "AI Infrastructure Boom",
      subtitle: "The Next Wave",
      description: "How founders are building the picks and shovels of AI",
      image: "/placeholder.svg?height=200&width=300",
      badge: "Featured",
      gradient: "from-purple-600 to-blue-600",
    },
    {
      id: "2",
      title: "Solo Builder Stories",
      subtitle: "One Person, Big Impact",
      description: "Meet the founders building million-dollar companies alone",
      image: "/placeholder.svg?height=200&width=300",
      badge: "Trending",
      gradient: "from-green-600 to-teal-600",
    },
    {
      id: "3",
      title: "Founder Grit",
      subtitle: "Against All Odds",
      description: "Stories of perseverance from the startup trenches",
      image: "/placeholder.svg?height=200&width=300",
      badge: "Popular",
      gradient: "from-orange-600 to-red-600",
    },
  ];

  return heroCards;
}
