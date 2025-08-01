import BottomNavigation from "@/components/bottom-navigation";
import { Search, Plus, Edit3, Calendar, Star } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notes - ProtoFrame Connect",
  description:
    "Create, organize, and search your notes with our intelligent note-taking app. Features include tagging, favorites, and advanced search capabilities.",
  openGraph: {
    title: "Notes - ProtoFrame Connect",
    description:
      "Create, organize, and search your notes with our intelligent note-taking app.",
    images: [
      {
        url: "/images/notes-app-og.png",
        width: 1200,
        height: 630,
        alt: "Notes App Interface",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Notes - ProtoFrame Connect",
    description:
      "Create, organize, and search your notes with our intelligent note-taking app.",
    images: ["/images/notes-app-og.png"],
  },
};

// Mock data for notes
const notes = [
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

export default function NotesPage() {
  return (
    <div className="bg-background flex flex-col h-full">
      {/* Header - Fixed height */}
      <div className="h-24 bg-background border-b px-4 flex flex-col justify-center">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-2xl font-bold">My Notes</h1>
          <button className="p-2 rounded-full bg-primary/10">
            <Star className="w-5 h-5 text-primary" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search notes..."
            className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Notes List - Adjusted height */}
      <div
        className="flex-1 overflow-y-auto custom-scrollbar"
        style={{ height: "calc(100vh - 12rem)" }}
      >
        <div className="p-4 space-y-3">
          {notes.map((note) => (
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

      {/* Floating Action Button */}
      <Link href="/create">
        <div className="fixed bottom-20 right-4 z-20">
          <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors">
            <Plus className="w-6 h-6 text-primary-foreground" />
          </div>
        </div>
      </Link>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
}
