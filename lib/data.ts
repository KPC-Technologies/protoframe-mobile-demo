import heroCardsData from "../data/hero-cards.json"
import themesData from "../data/themes.json"
import foundersData from "../data/founders.json"

export type HeroCard = {
  id: string
  title: string
  subtitle: string
  description: string
  image: string
  badge?: string
  gradient: string
}

export type Theme = {
  id: string
  title: string
  description: string
  color: string
  bgColor: string
}

export type Founder = {
  id: string
  name: string
  title: string
  company: string
  avatar: string
  signal: string
  signalType: "trending" | "hot" | "rising"
}

export async function getHeroCards(): Promise<HeroCard[]> {
  // Remove artificial delay - return data immediately
  return heroCardsData as HeroCard[]
}

export async function getThemes(): Promise<Theme[]> {
  // Remove artificial delay - return data immediately
  return themesData as Theme[]
}

export async function getFounders(): Promise<Founder[]> {
  // Remove artificial delay - return data immediately
  return foundersData as Founder[]
}

export async function searchContent(query: string) {
  // Keep minimal delay for search to feel responsive
  await new Promise((resolve) => setTimeout(resolve, 100))

  if (!query || query.trim() === "") {
    return {
      founders: [],
      themes: [],
      total: 0,
    }
  }

  const queryLower = query.toLowerCase()

  const matchedFounders = foundersData.filter(
    (founder) =>
      founder.name.toLowerCase().includes(queryLower) ||
      founder.company.toLowerCase().includes(queryLower) ||
      founder.signal.toLowerCase().includes(queryLower),
  )

  const matchedThemes = themesData.filter(
    (theme) => theme.title.toLowerCase().includes(queryLower) || theme.description.toLowerCase().includes(queryLower),
  )

  return {
    founders: matchedFounders,
    themes: matchedThemes,
    total: matchedFounders.length + matchedThemes.length,
  }
}
