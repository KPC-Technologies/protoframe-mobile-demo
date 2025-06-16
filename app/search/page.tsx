"use client"

import { useState, Suspense } from "react"
import { SearchIcon, X } from "lucide-react"
import { useRouter } from "next/navigation"
import { searchContent } from "@/actions/search-actions"

function SearchPageContent() {
  const [query, setQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [results, setResults] = useState<any>(null)
  const router = useRouter()

  const handleSearch = async () => {
    if (!query.trim()) return

    setIsSearching(true)
    try {
      const searchResults = await searchContent(query)
      setResults(searchResults)
    } catch (error) {
      console.error("Search error:", error)
    } finally {
      setIsSearching(false)
    }
  }

  const clearSearch = () => {
    setQuery("")
    setResults(null)
  }

  return (
    <div className="h-full bg-background flex flex-col">
      {/* Search Header */}
      <div className="bg-card px-4 py-3 border-b border-border flex-shrink-0">
        <h1 className="text-2xl font-bold text-foreground mb-4">Search</h1>

        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-5 w-5 text-muted-foreground" />
          </div>
          <input
            type="text"
            placeholder="Search founders, themes, stories..."
            className="block w-full pl-10 pr-10 py-2 border border-input rounded-lg focus:ring-primary focus:border-primary bg-background text-foreground placeholder-muted-foreground"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          {query && (
            <button onClick={clearSearch} className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <X className="h-5 w-5 text-muted-foreground" />
            </button>
          )}
        </div>
        <div className="mt-3 flex space-x-2 overflow-x-auto pb-1 modern-scrollbar">
          <button
            onClick={() => {
              setQuery("AI")
              handleSearch()
            }}
            className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm whitespace-nowrap hover:bg-secondary/80 transition-colors"
          >
            AI
          </button>
          <button
            onClick={() => {
              setQuery("Solo Founder")
              handleSearch()
            }}
            className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm whitespace-nowrap hover:bg-secondary/80 transition-colors"
          >
            Solo Founders
          </button>
          <button
            onClick={() => {
              setQuery("Climate")
              handleSearch()
            }}
            className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm whitespace-nowrap hover:bg-secondary/80 transition-colors"
          >
            Climate Tech
          </button>
          <button
            onClick={() => {
              setQuery("Funding")
              handleSearch()
            }}
            className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm whitespace-nowrap hover:bg-secondary/80 transition-colors"
          >
            Funding
          </button>
        </div>
      </div>

      {/* Search Content */}
      <div className="flex-1 overflow-y-auto p-4 modern-scrollbar">
        {isSearching ? (
          <div className="flex flex-col items-center justify-center py-10">
            <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
            <p className="mt-4 text-muted-foreground">Searching...</p>
          </div>
        ) : results ? (
          <div>
            {results.total === 0 ? (
              <div className="text-center py-10">
                <p className="text-muted-foreground">No results found for "{query}"</p>
                <button
                  onClick={clearSearch}
                  className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Clear Search
                </button>
              </div>
            ) : (
              <>
                <p className="text-sm text-muted-foreground mb-4">
                  Found {results.total} results for "{query}"
                </p>

                {results.founders.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3 text-foreground">Founders</h3>
                    <div className="grid grid-cols-1 gap-3">
                      {results.founders.map((founder: any) => (
                        <div
                          key={founder.id}
                          onClick={() => router.push(`/profile/${founder.vanityId}`)}
                          className="bg-card p-4 rounded-xl flex items-center space-x-3 cursor-pointer border border-border hover:bg-secondary/50 transition-colors"
                        >
                          <img
                            src={founder.avatar || "/placeholder.svg"}
                            alt={founder.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div>
                            <h4 className="font-medium text-foreground">{founder.name}</h4>
                            <p className="text-sm text-muted-foreground">{founder.company}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {results.themes.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-foreground">Themes</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {results.themes.map((theme: any) => (
                        <div
                          key={theme.id}
                          onClick={() => router.push(`/themes/${theme.id}`)}
                          className={`${theme.bgColor} p-4 rounded-xl cursor-pointer hover:opacity-80 transition-opacity`}
                        >
                          <h4 className={`font-medium ${theme.color}`}>{theme.title}</h4>
                          <p className="text-sm text-muted-foreground">{theme.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        ) : (
          <div className="py-10">
            <div className="text-center">
              <SearchIcon className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-medium text-foreground">Search for content</h3>
              <p className="mt-1 text-muted-foreground">Find founders, themes, and stories that interest you</p>
            </div>

            <div className="mt-10">
              <h4 className="text-sm font-medium text-foreground mb-3">Popular searches</h4>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setQuery("AI Infrastructure")
                    handleSearch()
                  }}
                  className="bg-card p-4 rounded-xl text-left border border-border hover:bg-secondary/50 transition-colors"
                >
                  <h5 className="font-medium text-foreground">AI Infrastructure</h5>
                  <p className="text-sm text-muted-foreground">Building AI's backbone</p>
                </button>
                <button
                  onClick={() => {
                    setQuery("Solo Builders")
                    handleSearch()
                  }}
                  className="bg-card p-4 rounded-xl text-left border border-border hover:bg-secondary/50 transition-colors"
                >
                  <h5 className="font-medium text-foreground">Solo Builders</h5>
                  <p className="text-sm text-muted-foreground">One-person companies</p>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="h-full bg-background flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        </div>
      }
    >
      <SearchPageContent />
    </Suspense>
  )
}
