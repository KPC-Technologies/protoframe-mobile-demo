"use client";

import { useState } from "react";
import BottomNavigation from "@/components/bottom-navigation";
import { ArrowLeft, Tag, Save, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CreateNotePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleSave = () => {
    if (title.trim() && content.trim()) {
      // Here you would typically save to a database
      // For now, we'll just navigate back to the notes list
      router.push("/");
    }
  };

  const canSave = title.trim() && content.trim();

  return (
    <div className="bg-background flex flex-col h-full">
      {/* Header - Fixed height */}
      <div className="h-24 bg-background border-b px-4 flex flex-col justify-center">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <Link href="/" className="p-2 rounded-full hover:bg-accent">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-lg font-semibold">Create Note</h1>
          </div>

          <button
            onClick={handleSave}
            disabled={!canSave}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 ${
              canSave
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            <Save className="w-4 h-4" />
            <span>Save</span>
          </button>
        </div>
      </div>

      {/* Form - Adjusted height */}
      <div
        className="flex-1 overflow-y-auto custom-scrollbar"
        style={{ height: "calc(100vh - 12rem)" }}
      >
        <div className="p-4 space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter note title..."
              className="w-full p-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Tag className="w-4 h-4 text-muted-foreground" />
              <label className="text-sm font-medium">Tags</label>
            </div>
            <div className="flex flex-wrap gap-2 mb-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full flex items-center space-x-1"
                >
                  <span>{tag}</span>
                  <button
                    onClick={() => removeTag(tag)}
                    className="ml-1 text-primary/70 hover:text-primary"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addTag()}
                placeholder="Add a tag..."
                className="flex-1 px-3 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button
                onClick={addTag}
                disabled={!newTag.trim()}
                className={`px-4 py-2 rounded-lg ${
                  newTag.trim()
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground cursor-not-allowed"
                }`}
              >
                Add
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your note here..."
              className="w-full min-h-[400px] p-4 bg-card border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Character Count */}
          <div className="text-sm text-muted-foreground text-right">
            {content.length} characters
          </div>

          {/* Quick Actions */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Quick Actions</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setContent((prev) => prev + "\n\n• ")}
                className="p-3 bg-card border border-border rounded-lg text-left hover:bg-accent/50 transition-colors"
              >
                <div className="font-medium">Add Bullet Point</div>
                <div className="text-xs text-muted-foreground">
                  Insert a new bullet point
                </div>
              </button>
              <button
                onClick={() => setContent((prev) => prev + "\n\n1. ")}
                className="p-3 bg-card border border-border rounded-lg text-left hover:bg-accent/50 transition-colors"
              >
                <div className="font-medium">Add Numbered List</div>
                <div className="text-xs text-muted-foreground">
                  Insert a numbered item
                </div>
              </button>
              <button
                onClick={() => setContent((prev) => prev + "\n\n---\n")}
                className="p-3 bg-card border border-border rounded-lg text-left hover:bg-accent/50 transition-colors"
              >
                <div className="font-medium">Add Divider</div>
                <div className="text-xs text-muted-foreground">
                  Insert a horizontal line
                </div>
              </button>
              <button
                onClick={() =>
                  setContent(
                    (prev) => prev + "\n\n📅 " + new Date().toLocaleDateString()
                  )
                }
                className="p-3 bg-card border border-border rounded-lg text-left hover:bg-accent/50 transition-colors"
              >
                <div className="font-medium">Add Date</div>
                <div className="text-xs text-muted-foreground">
                  Insert today's date
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
}
