"use client"

import { useState, useEffect } from "react"
import { MessageSquare, Search, MessageCircle } from "lucide-react"
import Link from "next/link"
import { useTempStore } from "@/contexts/frontline-provider"
import type { Connection } from "@/types"
import {
  initMockInteractions,
  onNewMessage,
  onConversationExpired,
  getRelativeTimeString,
  isExpired,
  cleanupMockInteractions,
} from "@/lib/mock-interaction"
import { getConnections } from "@/actions/message-actions"

export default function MessagesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("messages") // messages or connections
  const [hasInitialized, setHasInitialized] = useState(false)

  // Use temp store for connections with 5 minutes TTL for testing
  const {
    data: connections,
    setData: setConnections,
    loading: storeLoading,
  } = useTempStore<Connection[]>("connections", { ttl: 5 * 60 * 1000 }, []) // 5 minutes

  // Initialize mock interactions on first render
  useEffect(() => {
    initMockInteractions()

    // Cleanup on unmount
    return () => {
      cleanupMockInteractions()
    }
  }, [])

  // Listen for new messages and update connections
  useEffect(() => {
    // Skip if we don't have connections yet
    if (!connections || connections.length === 0) return

    const unsubscribeNewMessage = onNewMessage((conversationId, message) => {
      // Find the connection that matches this conversation
      const updatedConnections = connections.map((conn) => {
        if (conn.id === conversationId) {
          const currentUnreadCount = conn.unreadCount || 0
          return {
            ...conn,
            lastMessage: message.content,
            time: "just now",
            unread: true,
            unreadCount: currentUnreadCount + 1, // Increment unread count
            _timestamp: Date.now(), // Update timestamp
          }
        }
        return conn
      })

      setConnections(updatedConnections)
    })

    const unsubscribeExpiration = onConversationExpired((conversationId) => {
      // Remove expired conversation from the list
      const updatedConnections = connections.filter((conn) => conn.id !== conversationId)
      setConnections(updatedConnections)
    })

    return () => {
      unsubscribeNewMessage()
      unsubscribeExpiration()
    }
  }, [connections, setConnections])

  // Load initial data if not in store - only run once
  useEffect(() => {
    // Prevent multiple initializations
    if (hasInitialized || storeLoading) {
      return
    }

    async function loadConnections() {
      try {
        // If we already have data, don't fetch again
        if (connections && connections.length > 0) {
          setHasInitialized(true)
          return
        }

        // Use server action directly instead of fetch
        const data = await getConnections(searchQuery)
        await setConnections(data)
      } catch (error) {
        console.error("Failed to fetch connections:", error)
      } finally {
        setHasInitialized(true)
      }
    }

    loadConnections()
  }, [storeLoading, hasInitialized]) // Removed connections and setConnections from deps

  // Update time strings and filter expired connections every minute
  useEffect(() => {
    if (!connections || connections.length === 0) return

    const interval = setInterval(() => {
      const updatedConnections = connections
        .map((conn) => {
          // Parse the original timestamp if available
          if (conn._timestamp) {
            return {
              ...conn,
              time: getRelativeTimeString(conn._timestamp),
            }
          }
          return conn
        })
        .filter((conn) => {
          // Remove expired connections
          if (conn._timestamp && isExpired(conn._timestamp)) {
            return false
          }
          return true
        })

      // Only update if there are changes
      if (updatedConnections.length !== connections.length) {
        setConnections(updatedConnections)
      } else {
        // Check if any time strings changed
        const hasTimeChanges = updatedConnections.some((conn, index) => conn.time !== connections[index]?.time)
        if (hasTimeChanges) {
          setConnections(updatedConnections)
        }
      }
    }, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [connections, setConnections])

  // Filter connections based on search query
  const filteredConnections = (connections || []).filter(
    (connection) =>
      connection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      connection.title.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Separate online and offline connections for the connections tab
  const onlineConnections = filteredConnections.filter((conn) => conn.online)
  const offlineConnections = filteredConnections.filter((conn) => !conn.online)

  // Add a function to mark conversation as read
  const markAsRead = async (connectionId: string) => {
    if (!connections) return

    const updatedConnections = connections.map((conn) => {
      if (conn.id === connectionId) {
        return {
          ...conn,
          unread: false,
          unreadCount: 0, // Reset unread count
        }
      }
      return conn
    })

    await setConnections(updatedConnections)
  }

  // Update the renderMessagesList function to only show unread count when > 0
  const renderMessagesList = () => (
    <div className="space-y-3">
      {filteredConnections.map((connection) => (
        <Link
          key={connection.id}
          href={`/messages/${connection.id}`}
          onClick={() => markAsRead(connection.id)}
          className="bg-card rounded-xl p-4 border border-border hover:bg-secondary/50 transition-colors block"
        >
          <div className="flex items-start space-x-3">
            <div className="relative">
              <img
                src={connection.avatar || "/placeholder.svg"}
                alt={connection.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              {connection.online && (
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card"></span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-sm text-foreground">{connection.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-muted-foreground">{connection.time}</span>
                  {connection.unreadCount > 0 && (
                    <span className="bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded-full min-w-[20px] text-center">
                      {connection.unreadCount}
                    </span>
                  )}
                </div>
              </div>
              <p
                className={`text-sm mt-1 ${
                  connection.unreadCount > 0 ? "text-foreground/80 font-medium" : "text-foreground/80"
                }`}
              >
                {connection.lastMessage}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )

  // Update the renderConnectionsList function to only show unread count when > 0
  const renderConnectionsList = () => (
    <div className="space-y-6">
      {/* Online Connections */}
      {onlineConnections.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-3 px-1">Online ({onlineConnections.length})</h3>
          <div className="space-y-3">
            {onlineConnections.map((connection) => (
              <Link
                key={connection.id}
                href={`/messages/${connection.id}`}
                onClick={() => markAsRead(connection.id)}
                className="bg-card rounded-xl p-4 border border-border hover:bg-secondary/50 transition-colors block"
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src={connection.avatar || "/placeholder.svg"}
                      alt={connection.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-card flex items-center justify-center">
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground">{connection.name}</h4>
                    <p className="text-sm text-muted-foreground truncate">{connection.title}</p>
                  </div>

                  {connection.unreadCount > 0 && (
                    <span className="bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded-full min-w-[20px] text-center">
                      {connection.unreadCount}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Offline Connections */}
      {offlineConnections.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-3 px-1">Offline ({offlineConnections.length})</h3>
          <div className="space-y-3">
            {offlineConnections.map((connection) => (
              <Link
                key={connection.id}
                href={`/messages/${connection.id}`}
                onClick={() => markAsRead(connection.id)}
                className="bg-card rounded-xl p-4 border border-border hover:bg-secondary/50 transition-colors block"
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src={connection.avatar || "/placeholder.svg"}
                      alt={connection.name}
                      className="w-12 h-12 rounded-full object-cover opacity-75"
                    />
                    <span className="absolute bottom-0 right-0 w-4 h-4 bg-gray-400 rounded-full border-2 border-card"></span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground">{connection.name}</h4>
                    <p className="text-sm text-muted-foreground truncate">{connection.title}</p>
                  </div>

                  {connection.unreadCount > 0 && (
                    <span className="bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded-full min-w-[20px] text-center">
                      {connection.unreadCount}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )

  if (storeLoading || !hasInitialized) {
    return (
      <div className="h-full bg-background flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="h-full bg-background flex flex-col relative">
      {/* Header */}
      <div className="bg-card px-4 py-3 border-b border-border flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-foreground">Messages</h1>
          <div className="text-xs text-muted-foreground">{connections && connections.length > 0 && "Live Demo"}</div>
        </div>

        {/* Search */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-muted-foreground" />
          </div>
          <input
            type="text"
            placeholder={activeTab === "messages" ? "Search messages..." : "Search connections..."}
            className="block w-full pl-10 pr-4 py-2 text-sm border border-input rounded-lg focus:ring-primary focus:border-primary bg-background text-foreground placeholder-muted-foreground"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Tabs */}
        <div className="flex mt-4 border-b border-border">
          <button
            className={`pb-2 px-4 text-sm font-medium transition-colors ${
              activeTab === "messages"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("messages")}
          >
            Messages
          </button>
          <button
            className={`pb-2 px-4 text-sm font-medium transition-colors ${
              activeTab === "connections"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("connections")}
          >
            Connections
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto modern-scrollbar">
        {filteredConnections.length > 0 ? (
          <div className="p-4 pb-24">{activeTab === "messages" ? renderMessagesList() : renderConnectionsList()}</div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center p-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <MessageSquare className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">
              {searchQuery ? "No results found" : activeTab === "messages" ? "No messages yet" : "No connections yet"}
            </h2>
            <p className="text-muted-foreground max-w-xs">
              {searchQuery
                ? `No ${activeTab} match "${searchQuery}"`
                : activeTab === "messages"
                  ? "Connect with founders and investors to start conversations"
                  : "Connect with other founders and investors to build your network"}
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

      {/* Floating New Message Button */}
      <Link
        href="/messages/new"
        className="fixed bottom-24 right-4 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-50 hover:scale-105"
        aria-label="New message"
      >
        <MessageCircle className="w-6 h-6" />
      </Link>
    </div>
  )
}
