"use client"

import { useState, useEffect } from "react"
import { ChevronRight, Star, TrendingUp, Zap } from "lucide-react"

interface HeroCard {
  id: string
  title: string
  subtitle: string
  description: string
  image: string
  badge?: string
  gradient: string
}

interface Theme {
  id: string
  title: string
  description: string
  color: string
  bgColor: string
}

interface Founder {
  id: string
  name: string
  title: string
  avatar: string
  signal: string
  signalType: "trending" | "hot" | "rising"
  company: string
}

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
]

const themes: Theme[] = [
  {
    id: "ai-infra",
    title: "AI Infra",
    description: "Building AI's backbone",
    color: "text-purple",
    bgColor: "bg-purple/10",
  },
  {
    id: "founder-grit",
    title: "Founder Grit",
    description: "Stories of perseverance",
    color: "text-orange",
    bgColor: "bg-orange/10",
  },
  {
    id: "solo-builders",
    title: "Solo Builders",
    description: "One-person companies",
    color: "text-green",
    bgColor: "bg-green/10",
  },
  {
    id: "deep-tech",
    title: "Deep Tech",
    description: "Cutting-edge innovation",
    color: "text-blue",
    bgColor: "bg-blue/10",
  },
  {
    id: "climate-tech",
    title: "Climate Tech",
    description: "Saving the planet",
    color: "text-emerald",
    bgColor: "bg-emerald/10",
  },
]

const trendingFounders: Founder[] = [
  {
    id: "1",
    name: "Sarah Chen",
    title: "CEO",
    company: "VectorDB",
    avatar: "/placeholder.svg?height=40&width=40",
    signal: "Raised $50M Series B",
    signalType: "hot",
  },
  {
    id: "2",
    name: "Marcus Rodriguez",
    title: "Founder",
    company: "ClimateOS",
    avatar: "/placeholder.svg?height=40&width=40",
    signal: "Unicorn valuation",
    signalType: "trending",
  },
  {
    id: "3",
    name: "Priya Patel",
    title: "Solo Founder",
    company: "DevTools Pro",
    avatar: "/placeholder.svg?height=40&width=40",
    signal: "$10M ARR solo",
    signalType: "rising",
  },
  {
    id: "4",
    name: "Alex Kim",
    title: "CTO & Founder",
    company: "QuantumLabs",
    avatar: "/placeholder.svg?height=40&width=40",
    signal: "Breakthrough tech",
    signalType: "hot",
  },
]

export default function DiscoverScreen() {
  const [currentHero, setCurrentHero] = useState(0)

  // Auto-rotate hero cards
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroCards.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const getSignalIcon = (type: Founder["signalType"]) => {
    switch (type) {
      case "hot":
        return <Zap className="w-3 h-3 text-red-500" />
      case "trending":
        return <TrendingUp className="w-3 h-3 text-blue-500" />
      case "rising":
        return <Star className="w-3 h-3 text-yellow-500" />
    }
  }

  const getSignalColor = (type: Founder["signalType"]) => {
    switch (type) {
      case "hot":
        return "bg-red-50 text-red-700 border-red-200"
      case "trending":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "rising":
        return "bg-yellow-50 text-yellow-700 border-yellow-200"
    }
  }

  return (
    <div className="flex-1 bg-surface overflow-y-auto pb-20">
      {/* Header */}
      <div className="bg-card px-4 py-6 border-b border-border">
        <h1 className="text-2xl font-bold text-foreground">Discover</h1>
        <p className="text-sm text-muted-foreground mt-1">Stories that inspire builders</p>
      </div>

      {/* Hero Section */}
      <div className="px-4 py-6">
        <div className="relative h-48 rounded-2xl overflow-hidden">
          {heroCards.map((card, index) => (
            <div
              key={card.id}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentHero ? "opacity-100" : "opacity-0"
              }`}
            >
              <div
                className={`w-full h-full bg-gradient-to-r ${card.gradient} p-6 flex flex-col justify-between text-white relative overflow-hidden`}
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <img src={card.image || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  {card.badge && (
                    <span className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium mb-3">
                      {card.badge}
                    </span>
                  )}
                  <h2 className="text-xl font-bold mb-1">{card.title}</h2>
                  <p className="text-white/90 text-sm">{card.subtitle}</p>
                </div>

                <div className="relative z-10">
                  <p className="text-white/90 text-sm mb-3">{card.description}</p>
                  <button className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium">
                    <span>Explore</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {heroCards.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentHero(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentHero ? "bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Themes Section */}
      <div className="px-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Themes</h3>
          <button className="text-primary text-sm font-medium">See all</button>
        </div>

        <div className="flex space-x-3 overflow-x-auto pb-2">
          {themes.map((theme) => (
            <button key={theme.id} className={`flex-shrink-0 ${theme.bgColor} rounded-xl p-4 min-w-[140px] text-left`}>
              <h4 className={`font-semibold text-sm ${theme.color} mb-1`}>{theme.title}</h4>
              <p className="text-xs text-muted-foreground">{theme.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Trending Founders */}
      <div className="px-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Trending Founders</h3>
          <button className="text-primary text-sm font-medium">See all</button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {trendingFounders.map((founder) => (
            <button
              key={founder.id}
              className="bg-card rounded-xl p-4 text-left border border-border hover:border-gray-200 transition-colors"
            >
              <div className="flex items-center space-x-3 mb-3">
                <img
                  src={founder.avatar || "/placeholder.svg"}
                  alt={founder.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm text-foreground truncate">{founder.name}</h4>
                  <p className="text-xs text-muted-foreground truncate">{founder.title}</p>
                </div>
              </div>

              <p className="text-xs font-medium text-foreground mb-2">{founder.company}</p>

              <div
                className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${getSignalColor(founder.signalType)}`}
              >
                {getSignalIcon(founder.signalType)}
                <span>{founder.signal}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
