"use server"

import { readFile } from "fs/promises"
import path from "path"
import type { Connection, Conversation } from "@/types"
import { generateRecentTimestamp, getRelativeTimeString, isExpired } from "@/lib/mock-interaction"

// Helper function to read JSON files
async function readJsonFile<T>(filePath: string): Promise<T> {
  try {
    const fullPath = path.join(process.cwd(), filePath)
    const fileContents = await readFile(fullPath, "utf8")
    return JSON.parse(fileContents) as T
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error)
    throw new Error(`Failed to read data from ${filePath}`)
  }
}

// Connections (for messages)
export async function getConnections(query = ""): Promise<Connection[]> {
  // Base connections from our data
  const baseConnections = await readJsonFile<Connection[]>("data/connections.json")

  // Add recent timestamps and unread counts
  const connectionsWithRecentTimes = baseConnections.map((conn) => {
    // Generate a timestamp between now and 5 minutes ago
    const timestamp = Date.now() - Math.floor(Math.random() * 5 * 60 * 1000)

    // Set initial unread count (some connections start with unread messages)
    const initialUnreadCount = conn.unread ? Math.floor(Math.random() * 3) + 1 : 0

    return {
      ...conn,
      time: getRelativeTimeString(timestamp),
      unreadCount: initialUnreadCount,
      _timestamp: timestamp, // Store original timestamp for updates
    }
  })

  // Filter by query if provided
  const filteredConnections = query
    ? connectionsWithRecentTimes.filter(
        (conn) =>
          conn.name.toLowerCase().includes(query.toLowerCase()) ||
          conn.title.toLowerCase().includes(query.toLowerCase()),
      )
    : connectionsWithRecentTimes

  // Filter to only show messages from the last 5 minutes (not expired)
  return filteredConnections.filter((conn) => {
    // Check if connection has expired
    if (conn._timestamp && isExpired(conn._timestamp)) {
      return false
    }

    // Parse time string like "2m ago" or "just now"
    const timeStr = conn.time
    if (timeStr === "just now") return true

    // Extract number and unit
    const match = timeStr.match(/(\d+)([smhd])/)
    if (!match) return false

    const [_, value, unit] = match
    const numValue = Number.parseInt(value)

    // Check if within 5 minutes
    if (unit === "m" && numValue <= 5) return true
    if (unit === "s") return true

    return false
  })
}

// Conversations
export async function getConversations(): Promise<Record<string, Conversation>> {
  return readJsonFile<Record<string, Conversation>>("data/conversations.json")
}

// Get a single conversation by ID
export async function getConversation(id: string): Promise<Conversation | null> {
  try {
    // Base conversations from our data
    const conversations = await readJsonFile<Record<string, Conversation>>("data/conversations.json")
    const conversation = conversations[id]

    if (!conversation) {
      return null
    }

    // Update timestamps to be recent and mark messages as read/unread
    const updatedMessages = conversation.messages.map((msg, index) => {
      // Space messages out over the last 4 minutes
      const minutesAgo = 4 * (1 - index / conversation.messages.length)

      // Mark last few messages as unread if they're from the other person
      const isRecent = index >= conversation.messages.length - 2
      const isFromOther = msg.senderId !== "me"

      return {
        ...msg,
        timestamp: generateRecentTimestamp(minutesAgo),
        isRead: !(isRecent && isFromOther), // Recent messages from others are unread
      }
    })

    // Calculate unread count
    const unreadCount = updatedMessages.filter((msg) => !msg.isRead && msg.senderId !== "me").length

    return {
      ...conversation,
      messages: updatedMessages,
      unreadCount,
    }
  } catch (error) {
    console.error(`Error fetching conversation ${id}:`, error)
    return null
  }
}

// Search connections
export async function searchConnections(query: string): Promise<Connection[]> {
  return getConnections(query)
}

// Mark conversation as read
export async function markConversationAsRead(conversationId: string): Promise<void> {
  // This would typically update a database
  // For demo purposes, we'll just simulate the action
  await new Promise((resolve) => setTimeout(resolve, 50))
}
