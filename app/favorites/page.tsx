import BottomNavigation from "@/components/bottom-navigation";
import { Search, Star, Calendar, Filter, SortAsc } from "lucide-react";
import Link from "next/link";

// Mock data for favorited notes
const favoriteNotes = [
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
    id: "3",
    title: "Book Recommendations",
    content:
      "The Pragmatic Programmer, Clean Code, Design Patterns, Refactoring, Test Driven Development",
    date: "2024-01-13",
    isFavorite: true,
    tags: ["books", "learning"],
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

export default function FavoritesPage() {
  return (
    <div className="bg-background flex flex-col h-full">
      {/* Header - Fixed height */}
      <div className="h-24 bg-background border-b px-4 flex flex-col justify-center">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Star className="w-6 h-6 text-yellow-500 fill-current" />
            <h1 className="text-2xl font-bold">Favorites</h1>
            <span className="px-2 py-1 bg-primary/10 text-primary text-sm rounded-full">
              {favoriteNotes.length}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 rounded-full bg-accent">
              <Filter className="w-5 h-5 text-muted-foreground" />
            </button>
            <button className="p-2 rounded-full bg-accent">
              <SortAsc className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search favorites..."
            className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Favorites List - Adjusted height */}
      <div
        className="flex-1 overflow-y-auto custom-scrollbar"
        style={{ height: "calc(100vh - 12rem)" }}
      >
        <div className="p-4 space-y-3">
          {favoriteNotes.length > 0 ? (
            favoriteNotes.map((note) => (
              <Link key={note.id} href={`/note/${note.id}`}>
                <div className="bg-card border border-border rounded-lg p-4 hover:bg-accent/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-foreground line-clamp-1">
                      {note.title}
                    </h3>
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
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
            ))
          ) : (
            <div className="text-center py-12">
              <Star className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No favorites yet</h3>
              <p className="text-muted-foreground mb-4">
                Star notes to add them to your favorites
              </p>
              <Link href="/">
                <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg">
                  Browse Notes
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
}
