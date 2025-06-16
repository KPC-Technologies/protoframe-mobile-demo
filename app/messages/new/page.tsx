"use client"

import { useState, useRef, useEffect } from "react"
import { ArrowLeft, Search, Plus, Send } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

// Mock data for available connections
const availableConnections = [
  {
    id: "1",
    name: "Sarah Chen",
    title: "CEO at VectorDB",
    avatar: "/placeholder.svg?height=40&width=40",
    online: true,
  },
  {
    id: "2",
    name: "Marcus Rodriguez",
    title: "Founder at ClimateOS",
    avatar: "/placeholder.svg?height=40&width=40",
    online: true,
  },
  {
    id: "3",
    name: "Priya Patel",
    title: "Solo Founder at DevTools Pro",
    avatar: "/placeholder.svg?height=40&width=40",
    online: false,
  },
  {
    id: "4",
    name: "Alex Kim",
    title: "CTO & Founder at QuantumLabs",
    avatar: "/placeholder.svg?height=40&width=40",
    online: false,
  },
  {
    id: "5",
    name: "Jordan Taylor",
    title: "VP Engineering at StartupCo",
    avatar: "/placeholder.svg?height=40&width=40",
    online: true,
  },
  {
    id: "6",
    name: "Emma Wilson",
    title: "Product Manager at TechFlow",
    avatar: "/placeholder.svg?height=40&width=40",
    online: false,
  },
  {
    id: "7",
    name: "David Park",
    title: "Investor at Growth Capital",
    avatar: "/placeholder.svg?height=40&width=40",
    online: true,
  },
  {
    id: "8",
    name: "Lisa Zhang",
    title: "Designer & Founder at CreativeStudio",
    avatar: "/placeholder.svg?height=40&width=40",
    online: false,
  },
]

type Connection = (typeof availableConnections)[0]

export default function NewMessagePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRecipients, setSelectedRecipients] = useState<Connection[]>([])
  const [addingRecipients, setAddingRecipients] = useState(false)
  const [messageText, setMessageText] = useState("")
  const messageInputRef = useRef<HTMLInputElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  // Filter connections based on search query
  const filteredConnections = availableConnections.filter(
    (connection) =>
      !selectedRecipients.some((r) => r.id === connection.id) &&
      (connection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        connection.title.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  // Handle selecting a recipient
  const selectRecipient = (connection: Connection) => {
    setSelectedRecipients([...selectedRecipients, connection])
    setSearchQuery("")
    setAddingRecipients(false)

    // Focus message input after selecting first recipient
    if (selectedRecipients.length === 0) {
      setTimeout(() => {
        messageInputRef.current?.focus()
      }, 100)
    }
  }

  // Handle removing a recipient
  const removeRecipient = (id: string) => {
    setSelectedRecipients(selectedRecipients.filter((r) => r.id !== id))

    // If no recipients left, show contact list
    if (selectedRecipients.length === 1) {
      setAddingRecipients(true)
    }
  }

  // Handle sending the message
  const handleSendMessage = () => {
    if (!messageText.trim() || selectedRecipients.length === 0) return

    // For demo purposes, navigate to the first recipient's conversation
    // In a real app, you'd create a new conversation or group chat
    router.push(`/messages/${selectedRecipients[0].id}`)
  }

  // Focus search input when adding recipients
  useEffect(() => {
    if (addingRecipients) {
      setTimeout(() => {
        searchInputRef.current?.focus()
      }, 100)
    }
  }, [addingRecipients])

  // Show contact list initially if no recipients selected
  const showContactList = selectedRecipients.length === 0 || addingRecipients

  return (
    <div className="h-full bg-background flex flex-col">
      {/* Contact List View - shown when no recipients selected or adding recipients */}
      {showContactList && (
        <>
          {/* Header */}
          <div className="bg-card px-4 py-3 border-b border-border">
            <div className="flex items-center space-x-3 mb-4">
              {selectedRecipients.length > 0 ? (
                <button onClick={() => setAddingRecipients(false)} className="p-1">
                  <ArrowLeft className="w-5 h-5 text-muted-foreground" />
                </button>
              ) : (
                <Link href="/messages" className="p-1">
                  <ArrowLeft className="w-5 h-5 text-muted-foreground" />
                </Link>
              )}
              <h1 className="text-xl font-bold text-foreground">
                {selectedRecipients.length > 0 ? "Add Recipients" : "New Message"}
              </h1>
            </div>

            {/* Search */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-muted-foreground" />
              </div>
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search connections..."
                className="block w-full pl-10 pr-4 py-2 text-sm border border-input rounded-lg focus:ring-primary focus:border-primary bg-background text-foreground placeholder-muted-foreground"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Connections List */}
          <div className="flex-1 overflow-y-auto modern-scrollbar">
            {filteredConnections.length > 0 ? (
              <div className="p-4 space-y-3">
                {filteredConnections.map((connection) => (
                  <button
                    key={connection.id}
                    onClick={() => selectRecipient(connection)}
                    className="w-full bg-card rounded-xl p-4 border border-border hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <img
                          src={connection.avatar || "/placeholder.svg"}
                          alt={connection.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        {connection.online && (
                          <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-card"></span>
                        )}
                      </div>

                      <div className="flex-1 min-w-0 text-left">
                        <h4 className="font-medium text-foreground truncate">{connection.name}</h4>
                        <p className="text-sm text-muted-foreground truncate">{connection.title}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center p-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  {searchQuery ? "No connections found" : "No connections available"}
                </h2>
                <p className="text-muted-foreground max-w-xs">
                  {searchQuery
                    ? `No connections match "${searchQuery}"`
                    : "Connect with founders and investors to start messaging"}
                </p>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            )}
          </div>
        </>
      )}

      {/* Message View - shown when recipients are selected and not adding more */}
      {!showContactList && (
        <>
          {/* Header with Recipients */}
          <div className="bg-card py-3 border-b border-border flex items-center justify-between">
            <div className="flex items-center min-w-0 flex-1">
              <Link href="/messages" className="px-4 py-1 flex-shrink-0">
                <ArrowLeft className="w-5 h-5 text-muted-foreground" />
              </Link>
              <div className="flex items-center space-x-3 min-w-0 flex-1">
                {selectedRecipients.length === 1 ? (
                  // Single recipient - show like normal message header
                  <>
                    <div className="relative flex-shrink-0">
                      <img
                        src={selectedRecipients[0].avatar || "/placeholder.svg"}
                        alt={selectedRecipients[0].name}
                        className="w-9 h-9 rounded-full object-cover"
                      />
                      {selectedRecipients[0].online && (
                        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-card"></span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h1 className="text-sm font-medium text-foreground truncate">{selectedRecipients[0].name}</h1>
                      <p className="text-xs text-muted-foreground truncate">{selectedRecipients[0].title}</p>
                    </div>
                  </>
                ) : (
                  // Multiple recipients - show group info
                  <div className="min-w-0 flex-1">
                    <h1 className="text-sm font-medium text-foreground truncate">
                      {selectedRecipients.map((r) => r.name).join(", ")}
                    </h1>
                    <p className="text-xs text-muted-foreground">{selectedRecipients.length} recipients</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center pr-4 flex-shrink-0">
              <button
                onClick={() => setAddingRecipients(true)}
                className="p-2 hover:bg-secondary rounded-full transition-colors"
              >
                <Plus className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </div>

          {/* Message Content Area (empty for new message) */}
          <div className="flex-1 p-4">
            {/* This area would contain message history in a real conversation */}
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Send className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-foreground mb-1">New Conversation</h2>
              <p className="text-sm text-muted-foreground max-w-xs">
                {selectedRecipients.length === 1
                  ? `Start a conversation with ${selectedRecipients[0].name}`
                  : `Start a group conversation with ${selectedRecipients.length} people`}
              </p>
            </div>
          </div>

          {/* Message Input */}
          <div className="border-t border-border p-4">
            <div className="flex items-center space-x-3">
              <div className="flex-1 relative">
                <input
                  ref={messageInputRef}
                  type="text"
                  placeholder="Type a message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  className="w-full px-4 py-2 bg-background border border-input rounded-full focus:ring-primary focus:border-primary text-foreground placeholder-muted-foreground"
                />
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!messageText.trim()}
                className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
