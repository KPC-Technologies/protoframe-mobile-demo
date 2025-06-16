"use client"

import { useState, useRef, useEffect } from "react"
import { ArrowLeft, Send, MoreVertical } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useTempStore } from "@/contexts/frontline-provider"
import type { Conversation, Message } from "@/types"
import { onNewMessage } from "@/lib/mock-interaction"
import { getConversation, markConversationAsRead } from "@/actions/message-actions"

export default function MessageConversationPage() {
  const params = useParams()
  const conversationId = params.id as string
  const [newMessage, setNewMessage] = useState("")
  const [hasInitialized, setHasInitialized] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Use temp store for conversation with 5 minutes TTL for testing
  const {
    data: conversation,
    setData: setConversation,
    loading: storeLoading,
  } = useTempStore<Conversation>(`conversation_${conversationId}`, { ttl: 5 * 60 * 1000 }) // 5 minutes

  const [messages, setMessages] = useState<Message[]>([])

  // Listen for new messages
  useEffect(() => {
    if (!conversation) return

    const unsubscribe = onNewMessage((msgConversationId, message) => {
      if (msgConversationId === conversationId) {
        // Mark new message as unread initially
        const newMessageWithReadStatus = {
          ...message,
          isRead: false,
        }

        // Add the new message to our local state
        setMessages((prev) => [...prev, newMessageWithReadStatus])

        // Also update the conversation in the store
        const updatedMessages = [...conversation.messages, newMessageWithReadStatus]
        const unreadCount = updatedMessages.filter((msg) => !msg.isRead && msg.senderId !== "me").length

        setConversation({
          ...conversation,
          messages: updatedMessages,
          unreadCount,
        })
      }
    })

    return () => unsubscribe()
  }, [conversation, conversationId, setConversation])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  // Mark all messages as read when conversation is viewed
  const markAllMessagesAsRead = async () => {
    if (!conversation) return

    const updatedMessages = conversation.messages.map((msg) => ({
      ...msg,
      isRead: true,
    }))

    const updatedConversation = {
      ...conversation,
      messages: updatedMessages,
      unreadCount: 0,
    }

    await setConversation(updatedConversation)
    setMessages(updatedMessages)
  }

  // Load conversation data - only run once
  useEffect(() => {
    // Prevent multiple initializations
    if (hasInitialized || storeLoading) {
      return
    }

    async function loadConversation() {
      if (conversationId === "new") {
        setHasInitialized(true)
        return
      }

      try {
        // If we already have conversation data, use it
        if (conversation) {
          setMessages(conversation.messages)
          setHasInitialized(true)

          // Mark as read when opening
          await markConversationAsRead(conversationId)
          await markAllMessagesAsRead()
          return
        }

        // Use server action directly instead of fetch
        const data = await getConversation(conversationId)

        if (data) {
          await setConversation(data)
          setMessages(data.messages)

          // Mark as read when opening
          await markConversationAsRead(conversationId)

          // Mark all messages as read after a short delay (to show the unread state briefly)
          setTimeout(() => {
            markAllMessagesAsRead()
          }, 500)
        } else {
          // Handle 404 or other errors
          await setConversation(null)
        }
      } catch (error) {
        console.error("Failed to fetch conversation:", error)
        await setConversation(null)
      } finally {
        setHasInitialized(true)
      }
    }

    loadConversation()
  }, [storeLoading, hasInitialized, conversationId]) // Removed conversation and setConversation from deps

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !conversation) return

    const message: Message = {
      id: Date.now().toString(),
      senderId: "me",
      content: newMessage.trim(),
      timestamp: new Date().toISOString(),
      type: "text",
      isRead: true, // Our own messages are always read
    }

    const updatedMessages = [...messages, message]
    setMessages(updatedMessages)
    setNewMessage("")

    // Update conversation in temp store
    const updatedConversation = {
      ...conversation,
      messages: updatedMessages,
      unreadCount: updatedMessages.filter((msg) => !msg.isRead && msg.senderId !== "me").length,
    }
    await setConversation(updatedConversation)

    // Simulate a response after a longer delay (for demo purposes)
    if (Math.random() > 0.3) {
      // 70% chance of response
      setTimeout(
        () => {
          const responseMessage: Message = {
            id: `response-${Date.now()}`,
            senderId: conversation.user.id,
            content: getRandomResponse(conversation.user.name),
            timestamp: new Date().toISOString(),
            type: "text",
            isRead: false, // Incoming messages start as unread
          }

          setMessages((prev) => [...prev, responseMessage])

          const finalMessages = [...updatedMessages, responseMessage]
          const finalUnreadCount = finalMessages.filter((msg) => !msg.isRead && msg.senderId !== "me").length

          setConversation({
            ...updatedConversation,
            messages: finalMessages,
            unreadCount: finalUnreadCount,
          })

          // Auto-mark as read after a few seconds since user is viewing the conversation
          setTimeout(() => {
            const readMessages = finalMessages.map((msg) => ({ ...msg, isRead: true }))
            setMessages(readMessages)
            setConversation({
              ...updatedConversation,
              messages: readMessages,
              unreadCount: 0,
            })
          }, 2000)
        },
        3000 + Math.random() * 5000, // Random delay between 3-8 seconds (slower)
      )
    }
  }

  // Generate a random response based on the user
  const getRandomResponse = (name: string): string => {
    const responses = [
      `Thanks for the update!`,
      `That sounds interesting. Let's discuss more soon.`,
      `Great point! I'll think about that.`,
      `I appreciate your perspective on this.`,
      `Let me check with my team and get back to you.`,
      `Would you be free to meet about this next week?`,
      `I've been thinking the same thing!`,
      `That's exactly what we need right now.`,
    ]

    return responses[Math.floor(Math.random() * responses.length)]
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  if (storeLoading || !hasInitialized) {
    return (
      <div className="h-full bg-background flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    )
  }

  if (conversationId === "new") {
    return null // This will be handled by the new message page
  }

  if (!conversation) {
    return (
      <div className="h-full bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-foreground mb-2">Conversation not found</h2>
          <Link href="/messages" className="text-primary hover:underline">
            Back to Messages
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full bg-background flex flex-col">
      {/* Header */}
      <div className="bg-card py-3 border-b border-border flex items-center justify-between">
        <div className="flex items-center min-w-0 flex-1">
          <Link href="/messages" className="px-4 py-1 flex-shrink-0">
            <ArrowLeft className="w-5 h-5 text-muted-foreground" />
          </Link>
          <div className="flex items-center space-x-3 min-w-0 flex-1">
            <div className="relative flex-shrink-0">
              <img
                src={conversation.user.avatar || "/placeholder.svg"}
                alt={conversation.user.name}
                className="w-9 h-9 rounded-full object-cover"
              />
              {conversation.user.online && (
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-card"></span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-sm font-medium text-foreground truncate">{conversation.user.name}</h1>
              <p className="text-xs text-muted-foreground truncate">{conversation.user.title}</p>
            </div>
          </div>
          <div className="text-xs text-muted-foreground px-2">Live Demo</div>
        </div>

        <div className="flex items-center pr-4 flex-shrink-0">
          <button className="p-2 hover:bg-secondary rounded-full transition-colors">
            <MoreVertical className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 modern-scrollbar">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.senderId === "me" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2 relative ${
                message.senderId === "me"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              <p className="text-sm">{message.content}</p>
              <p
                className={`text-xs mt-1 ${
                  message.senderId === "me" ? "text-primary-foreground/70" : "text-muted-foreground"
                }`}
              >
                {formatTime(message.timestamp)}
              </p>

              {/* Unread indicator for messages from others */}
              {message.senderId !== "me" && message.isRead === false && (
                <div className="absolute -right-1 -bottom-1 w-3 h-3 bg-primary rounded-full border-2 border-background"></div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="bg-card border-t border-border p-4">
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              className="w-full px-4 py-2 bg-background border border-input rounded-full focus:ring-primary focus:border-primary text-foreground placeholder-muted-foreground"
            />
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
