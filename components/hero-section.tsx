"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { ChevronRight, ChevronLeft } from "lucide-react"
import type { HeroCard } from "../lib/data"

export default function HeroSection({ heroCards }: { heroCards: HeroCard[] }) {
  const [currentHero, setCurrentHero] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const touchStartX = useRef<number>(0)
  const touchEndX = useRef<number>(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const [showArrows, setShowArrows] = useState(false)
  const hideArrowsTimer = useRef<NodeJS.Timeout | null>(null)

  // Auto-rotate hero cards
  useEffect(() => {
    if (!isAutoPlaying) return

    const timer = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroCards.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroCards.length, isAutoPlaying])

  useEffect(() => {
    return () => {
      if (hideArrowsTimer.current) {
        clearTimeout(hideArrowsTimer.current)
      }
    }
  }, [])

  const showArrowsTemporarily = () => {
    setShowArrows(true)
    if (hideArrowsTimer.current) {
      clearTimeout(hideArrowsTimer.current)
    }
    hideArrowsTimer.current = setTimeout(() => {
      setShowArrows(false)
    }, 3000) // Hide after 3 seconds of no interaction
  }

  // Handle touch events for swiping
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX
    setIsAutoPlaying(false) // Pause auto-play when user interacts
    showArrowsTemporarily()
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX
  }

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return

    const distance = touchStartX.current - touchEndX.current
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe) {
      // Swipe left - go to next
      setCurrentHero((prev) => (prev + 1) % heroCards.length)
    }

    if (isRightSwipe) {
      // Swipe right - go to previous
      setCurrentHero((prev) => (prev - 1 + heroCards.length) % heroCards.length)
    }

    // Resume auto-play after 3 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 3000)
  }

  // Handle mouse events for desktop
  const handleMouseDown = (e: React.MouseEvent) => {
    touchStartX.current = e.clientX
    setIsAutoPlaying(false)
    showArrowsTemporarily()
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (touchStartX.current) {
      touchEndX.current = e.clientX
    }
  }

  const handleMouseUp = () => {
    if (!touchStartX.current || !touchEndX.current) return

    const distance = touchStartX.current - touchEndX.current
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe) {
      setCurrentHero((prev) => (prev + 1) % heroCards.length)
    }

    if (isRightSwipe) {
      setCurrentHero((prev) => (prev - 1 + heroCards.length) % heroCards.length)
    }

    touchStartX.current = 0
    touchEndX.current = 0
    setTimeout(() => setIsAutoPlaying(true), 3000)
  }

  // Navigate to specific card
  const goToCard = (index: number) => {
    setCurrentHero(index)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 3000)
    showArrowsTemporarily()
  }

  // Handle CTA click
  const handleCTAClick = () => {
    const currentCard = heroCards[currentHero]
    // You can customize this action based on the card
    console.log(`Exploring: ${currentCard.title}`)
    // Example: navigate to a specific page or open a modal
    // router.push(`/stories/${currentCard.id}`)
  }

  if (!heroCards.length) return null

  const currentCard = heroCards[currentHero]

  return (
    <div className="px-4 py-6">
      <div
        ref={containerRef}
        className="relative h-48 rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing select-none"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseEnter={showArrowsTemporarily}
      >
        {/* Navigation Arrows */}
        <button
          onClick={() => setCurrentHero((prev) => (prev - 1 + heroCards.length) % heroCards.length)}
          className={`absolute left-2 top-1/2 transform -translate-y-1/2 z-20 w-8 h-8 bg-black/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/40 transition-all duration-300 ${
            showArrows ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          aria-label="Previous card"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={() => setCurrentHero((prev) => (prev + 1) % heroCards.length)}
          className={`absolute right-2 top-1/2 transform -translate-y-1/2 z-20 w-8 h-8 bg-black/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/40 transition-all duration-300 ${
            showArrows ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          aria-label="Next card"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Card Content */}
        {heroCards.map((card, index) => (
          <div
            key={card.id}
            className={`absolute inset-0 transition-all duration-500 ease-in-out ${
              index === currentHero
                ? "opacity-100 transform translate-x-0"
                : index < currentHero
                  ? "opacity-0 transform -translate-x-full"
                  : "opacity-0 transform translate-x-full"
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
                <h2 className="text-xl font-bold mb-2">{card.title}</h2>
                <p className="text-white/90 text-sm">{card.description}</p>
              </div>

              <div className="relative z-10">
                {/* CTA Button - Positioned above dots */}
                <button
                  onClick={handleCTAClick}
                  className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors mb-4"
                >
                  <span>Explore</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Dots Indicator - Now below CTA */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {heroCards.map((_, index) => (
            <button
              key={index}
              onClick={() => goToCard(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 hover:scale-125 ${
                index === currentHero ? "bg-white" : "bg-white/50 hover:bg-white/75"
              }`}
              aria-label={`Go to card ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
