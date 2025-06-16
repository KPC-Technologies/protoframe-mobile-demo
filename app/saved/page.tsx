import { Bookmark } from "lucide-react"

export default function SavedPage() {
  return (
    <div className="h-full bg-background overflow-y-auto modern-scrollbar">
      {/* Header */}
      <div className="bg-card px-4 py-3 border-b border-border">
        <h1 className="text-2xl font-bold text-foreground">Saved</h1>
      </div>

      {/* Empty State */}
      <div className="flex flex-col items-center justify-center p-8 text-center h-[60vh]">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
          <Bookmark className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-xl font-semibold text-foreground mb-2">No saved items yet</h2>
        <p className="text-muted-foreground max-w-xs">
          Save stories, founders, and themes to build your personal knowledge base
        </p>
      </div>
    </div>
  )
}
