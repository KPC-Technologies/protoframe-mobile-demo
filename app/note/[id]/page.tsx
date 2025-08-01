"use client";

import { useState } from "react";
import BottomNavigation from "@/components/bottom-navigation";
import {
  ArrowLeft,
  Edit3,
  Star,
  Trash2,
  Tag,
  Calendar,
  Share2,
} from "lucide-react";
import Link from "next/link";

// Mock data for the specific note
const noteData = {
  id: "1",
  title: "Meeting Notes - Q4 Planning",
  content:
    "Discussed new product features and timeline for Q4 release. Team agreed on prioritizing user experience improvements.\n\nKey points:\n- Launch new mobile app by end of Q4\n- Focus on user onboarding flow\n- Implement analytics dashboard\n- Plan marketing campaign\n\nNext steps:\n1. Create detailed project timeline\n2. Assign team responsibilities\n3. Set up weekly check-ins\n4. Prepare budget proposal",
  date: "2024-01-15",
  isFavorite: true,
  tags: ["work", "meeting", "planning", "q4"],
};

export default function NotePage({ params }: { params: { id: string } }) {
  const [isEditing, setIsEditing] = useState(false);
  const [note, setNote] = useState(noteData);
  const [newTag, setNewTag] = useState("");

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to a database
  };

  const toggleFavorite = () => {
    setNote((prev) => ({ ...prev, isFavorite: !prev.isFavorite }));
  };

  const addTag = () => {
    if (newTag.trim() && !note.tags.includes(newTag.trim())) {
      setNote((prev) => ({ ...prev, tags: [...prev.tags, newTag.trim()] }));
      setNewTag("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setNote((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  return (
    <div className="bg-background flex flex-col h-full">
      {/* Header - Fixed height */}
      <div className="h-24 bg-background border-b px-4 flex flex-col justify-center">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <Link href="/" className="p-2 rounded-full hover:bg-accent">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-lg font-semibold">Note</h1>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Calendar className="w-3 h-3" />
                <span>{new Date(note.date).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={toggleFavorite}
              className={`p-2 rounded-full ${
                note.isFavorite ? "bg-yellow-500/10" : "bg-accent"
              }`}
            >
              <Star
                className={`w-5 h-5 ${
                  note.isFavorite
                    ? "text-yellow-500 fill-current"
                    : "text-muted-foreground"
                }`}
              />
            </button>
            <button className="p-2 rounded-full bg-accent">
              <Share2 className="w-5 h-5 text-muted-foreground" />
            </button>
            <button className="p-2 rounded-full bg-accent">
              <Trash2 className="w-5 h-5 text-red-500" />
            </button>
          </div>
        </div>
      </div>

      {/* Note Content - Adjusted height */}
      <div
        className="flex-1 overflow-y-auto custom-scrollbar"
        style={{ height: "calc(100vh - 12rem)" }}
      >
        <div className="p-4 space-y-6">
          {/* Title */}
          <div>
            {isEditing ? (
              <input
                type="text"
                value={note.title}
                onChange={(e) =>
                  setNote((prev) => ({ ...prev, title: e.target.value }))
                }
                className="w-full text-xl font-bold bg-transparent border-none outline-none focus:ring-0"
                placeholder="Note title..."
              />
            ) : (
              <h2 className="text-xl font-bold">{note.title}</h2>
            )}
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Tag className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">Tags</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {note.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full flex items-center space-x-1"
                >
                  <span>{tag}</span>
                  {isEditing && (
                    <button
                      onClick={() => removeTag(tag)}
                      className="ml-1 text-primary/70 hover:text-primary"
                    >
                      ×
                    </button>
                  )}
                </span>
              ))}
              {isEditing && (
                <div className="flex items-center space-x-1">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addTag()}
                    placeholder="Add tag..."
                    className="px-2 py-1 text-sm border border-border rounded-full focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button
                    onClick={addTag}
                    className="px-2 py-1 bg-primary text-primary-foreground text-sm rounded-full"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Content</span>
              <button
                onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                className="flex items-center space-x-1 px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full"
              >
                <Edit3 className="w-3 h-3" />
                <span>{isEditing ? "Save" : "Edit"}</span>
              </button>
            </div>

            {isEditing ? (
              <textarea
                value={note.content}
                onChange={(e) =>
                  setNote((prev) => ({ ...prev, content: e.target.value }))
                }
                className="w-full min-h-[300px] p-4 bg-card border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="Write your note here..."
              />
            ) : (
              <div className="p-4 bg-card border border-border rounded-lg min-h-[300px] whitespace-pre-wrap">
                {note.content}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className="flex space-x-3 pt-4">
              <button
                onClick={() => setIsEditing(false)}
                className="flex-1 py-2 px-4 border border-border rounded-lg text-foreground"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 py-2 px-4 bg-primary text-primary-foreground rounded-lg"
              >
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
}
