"use client";

import { useState } from "react";
import BottomNavigation from "@/components/bottom-navigation";
import { Search, Filter, Calendar, Star, Tag, X } from "lucide-react";
import Link from "next/link";

// Mock data for search results
const allNotes = [
  {
    id: "1",
    title: "Meeting Notes - Q4 Planning",
    content:
      "Discussed new product features and timeline for Q4 release. Team agreed on prioritizing user experience improvements.",
    date: "2024-01-15",
    isFavorite: true,
    tags: ["work", "meeting"],
  },
  {
    id: "2",
    title: "Shopping List",
    content:
      "Milk, bread, eggs, bananas, coffee beans, yogurt, chicken breast, vegetables",
    date: "2024-01-14",
    isFavorite: false,
    tags: ["personal", "shopping"],
  },
  {
    id: "3",
    title: "Book Recommendations",
    content:
      "The Pragmatic Programmer, Clean Code, Design Patterns, Refactoring, Test Driven Development",
    date: "2024-01-13",
    isFavorite: true,
    tags: ["books", "learning"],
  },
  {
    id: "4",
    title: "Ideas for Weekend Project",
    content:
      "Build a weather app with React Native, Create a recipe manager, Design a habit tracker",
    date: "2024-01-12",
    isFavorite: false,
    tags: ["ideas", "projects"],
  },
  {
    id: "5",
    title: "Travel Plans - Summer 2024",
    content:
      "Research destinations: Japan, Italy, or Costa Rica. Check visa requirements and budget planning.",
    date: "2024-01-11",
    isFavorite: true,
    tags: ["travel", "planning"],
  },
];

const availableTags = [
  "work",
  "meeting",
  "personal",
  "shopping",
  "books",
  "learning",
  "ideas",
  "projects",
  "travel",
  "planning",
];

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  // Filter notes based on search criteria
  const filteredNotes = allNotes.filter((note) => {
    const matchesSearch =
      searchQuery === "" ||
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTags =
      selectedTags.length === 0 ||
      selectedTags.some((tag) => note.tags.includes(tag));

    const matchesFavorites = !favoritesOnly || note.isFavorite;

    return matchesSearch && matchesTags && matchesFavorites;
  });

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSelectedTags([]);
    setFavoritesOnly(false);
    setSearchQuery("");
  };

  return (
    <div className="bg-background flex flex-col h-full">
      {/* Header - Fixed height */}
      <div className="h-24 bg-background border-b px-4 flex flex-col justify-center">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-2xl font-bold">Search</h1>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-full ${
              showFilters ? "bg-primary text-primary-foreground" : "bg-accent"
            }`}
          >
            <Filter className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notes..."
            className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {/* Active Filters */}
        {(selectedTags.length > 0 || favoritesOnly) && (
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Filters:</span>
              {selectedTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full flex items-center space-x-1"
                >
                  <span>{tag}</span>
                  <button onClick={() => toggleTag(tag)} className="ml-1">
                    ×
                  </button>
                </span>
              ))}
              {favoritesOnly && (
                <span className="px-2 py-1 bg-yellow-500/10 text-yellow-600 text-xs rounded-full flex items-center space-x-1">
                  <span>Favorites only</span>
                  <button
                    onClick={() => setFavoritesOnly(false)}
                    className="ml-1"
                  >
                    ×
                  </button>
                </span>
              )}
            </div>
            <button onClick={clearFilters} className="text-sm text-primary">
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-card border-b p-4">
          <div className="space-y-4">
            {/* Favorites Filter */}
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="favorites-only"
                checked={favoritesOnly}
                onChange={(e) => setFavoritesOnly(e.target.checked)}
                className="rounded"
              />
              <label
                htmlFor="favorites-only"
                className="flex items-center space-x-2"
              >
                <Star className="w-4 h-4 text-yellow-500" />
                <span className="text-sm">Favorites only</span>
              </label>
            </div>

            {/* Tags Filter */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Tag className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">Filter by tags</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {availableTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      selectedTags.includes(tag)
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-accent"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search Results - Adjusted height */}
      <div
        className="flex-1 overflow-y-auto custom-scrollbar"
        style={{
          height: showFilters ? "calc(100vh - 20rem)" : "calc(100vh - 12rem)",
        }}
      >
        <div className="p-4">
          {searchQuery || selectedTags.length > 0 || favoritesOnly ? (
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {filteredNotes.length} result
                  {filteredNotes.length !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Search your notes</h3>
              <p className="text-muted-foreground">
                Enter keywords or use filters to find what you're looking for
              </p>
            </div>
          )}

          <div className="space-y-3">
            {filteredNotes.map((note) => (
              <Link key={note.id} href={`/note/${note.id}`}>
                <div className="bg-card border border-border rounded-lg p-4 hover:bg-accent/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-foreground line-clamp-1">
                      {note.title}
                    </h3>
                    {note.isFavorite && (
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {note.content}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {new Date(note.date).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex space-x-1">
                      {note.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                      {note.tags.length > 2 && (
                        <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                          +{note.tags.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
}
