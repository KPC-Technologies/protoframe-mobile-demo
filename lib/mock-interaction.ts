import type { Message } from "@/types"

// Store for tracking when the app was loaded
let appLoadTime = Date.now()

// Reset app load time (called when app initializes)
export function resetAppLoadTime() {
  appLoadTime = Date.now()
}

// Get relative time string (e.g., "2m ago", "just now")
export function getRelativeTimeString(timestamp: number): string {
  const now = Date.now()
  const diffSeconds = Math.floor((now - timestamp) / 1000)

  if (diffSeconds < 10) return "just now"
  if (diffSeconds < 60) return `${diffSeconds}s ago`

  const diffMinutes = Math.floor(diffSeconds / 60)
  if (diffMinutes < 60) return `${diffMinutes}m ago`

  const diffHours = Math.floor(diffMinutes / 60)
  if (diffHours < 24) return `${diffHours}h ago`

  const diffDays = Math.floor(diffHours / 24)
  return `${diffDays}d ago`
}

// Generate a timestamp within the last few minutes
export function generateRecentTimestamp(maxMinutesAgo = 4): string {
  // Random time between now and maxMinutesAgo minutes ago
  const randomMinutesAgo = Math.random() * maxMinutesAgo
  const timestamp = new Date(Date.now() - randomMinutesAgo * 60 * 1000)
  return timestamp.toISOString()
}

// Check if a message/connection has expired (older than 5 minutes)
export function isExpired(timestamp: number): boolean {
  const now = Date.now()
  const fiveMinutesAgo = now - 5 * 60 * 1000 // 5 minutes in milliseconds
  return timestamp < fiveMinutesAgo
}

// Scheduled messages to be delivered after app loads - SLOWED DOWN
interface ScheduledMessage {
  conversationId: string
  message: Message
  deliveryTime: number // milliseconds after app load
  delivered?: boolean // Track if message has been delivered
}

const scheduledMessages: ScheduledMessage[] = [
  {
    conversationId: "1",
    message: {
      id: "auto-1",
      senderId: "1",
      content: "By the way, I'm presenting at the AI Summit next week. Will you be there?",
      timestamp: "",
      type: "text",
    },
    deliveryTime: 30000, // 30 seconds after load
  },
  {
    conversationId: "3",
    message: {
      id: "auto-2",
      senderId: "3",
      content: "I just launched my new SaaS product! Would love your feedback.",
      timestamp: "",
      type: "text",
    },
    deliveryTime: 75000, // 75 seconds after load
  },
  {
    conversationId: "2",
    message: {
      id: "auto-3",
      senderId: "2",
      content: "Our climate tech solution just got featured in TechCrunch!",
      timestamp: "",
      type: "text",
    },
    deliveryTime: 120000, // 2 minutes after load
  },
  {
    conversationId: "5",
    message: {
      id: "auto-4",
      senderId: "5",
      content: "Just confirmed my presentation slot. Looking forward to seeing you there!",
      timestamp: "",
      type: "text",
    },
    deliveryTime: 180000, // 3 minutes after load
  },
  {
    conversationId: "7",
    message: {
      id: "auto-5",
      senderId: "7",
      content: "I've reviewed your deck. Very impressive metrics! Let's schedule that call.",
      timestamp: "",
      type: "text",
    },
    deliveryTime: 240000, // 4 minutes after load
  },
]

// Callbacks for new messages
type MessageCallback = (conversationId: string, message: Message) => void
type ExpirationCallback = (conversationId: string) => void

const messageCallbacks: MessageCallback[] = []
const expirationCallbacks: ExpirationCallback[] = []

// Register a callback for new messages
export function onNewMessage(callback: MessageCallback) {
  messageCallbacks.push(callback)
  return () => {
    const index = messageCallbacks.indexOf(callback)
    if (index !== -1) {
      messageCallbacks.splice(index, 1)
    }
  }
}

// Register a callback for when conversations expire
export function onConversationExpired(callback: ExpirationCallback) {
  expirationCallbacks.push(callback)
  return () => {
    const index = expirationCallbacks.indexOf(callback)
    if (index !== -1) {
      expirationCallbacks.splice(index, 1)
    }
  }
}

// Add a function to update connection read status
export function updateConnectionReadStatus(connectionId: string, isRead = true) {
  // This would typically update a database
  // For demo purposes, we'll emit an event that components can listen to
  const event = new CustomEvent("connectionReadStatusChanged", {
    detail: { connectionId, isRead },
  })

  if (typeof window !== "undefined") {
    window.dispatchEvent(event)
  }
}

// Update the onNewMessage function to mark messages as unread by default
export function deliverScheduledMessage(conversationId: string, message: Message) {
  // Check if this message has already been delivered
  const scheduledMessage = scheduledMessages.find(
    (sm) => sm.message.id === message.id && sm.conversationId === conversationId,
  )

  if (scheduledMessage?.delivered) {
    console.log(`Message ${message.id} already delivered, skipping`)
    return
  }

  // Mark as delivered to prevent duplicates
  if (scheduledMessage) {
    scheduledMessage.delivered = true
  }

  // Update timestamp to now
  message.timestamp = new Date().toISOString()

  // Notify all callbacks
  messageCallbacks.forEach((callback) => {
    callback(conversationId, message)
  })

  // Mark the connection as having unread messages
  updateConnectionReadStatus(conversationId, false)
}

// Function to notify about expired conversations
export function notifyConversationExpired(conversationId: string) {
  expirationCallbacks.forEach((callback) => {
    callback(conversationId)
  })
}

// Set up expiration monitoring
let expirationInterval: NodeJS.Timeout | null = null

function startExpirationMonitoring() {
  // Clear any existing interval
  if (expirationInterval) {
    clearInterval(expirationInterval)
  }

  // Check for expired conversations every 30 seconds
  expirationInterval = setInterval(() => {
    const now = Date.now()
    const fiveMinutesAgo = now - 5 * 60 * 1000

    // Check if any conversations should expire
    // This is a simple check - in a real app you'd track conversation timestamps
    const appAge = now - appLoadTime

    // Start expiring conversations after 6 minutes of app runtime
    if (appAge > 6 * 60 * 1000) {
      // Expire conversations in order, starting with the oldest
      const conversationsToExpire = ["8", "6", "4"] // Start with least active ones

      conversationsToExpire.forEach((id, index) => {
        // Stagger the expiration
        setTimeout(() => {
          notifyConversationExpired(id)
        }, index * 30000) // 30 seconds apart
      })

      // Clear the interval after starting expiration process
      if (expirationInterval) {
        clearInterval(expirationInterval)
        expirationInterval = null
      }
    }
  }, 30000) // Check every 30 seconds
}

// Initialize mock interactions
export function initMockInteractions() {
  resetAppLoadTime()

  // Reset delivery status for all scheduled messages
  scheduledMessages.forEach((message) => {
    message.delivered = false
  })

  // Schedule delivery of mock messages with longer intervals
  scheduledMessages.forEach((scheduled) => {
    setTimeout(() => {
      // Double-check that message hasn't been delivered yet
      if (!scheduled.delivered) {
        deliverScheduledMessage(scheduled.conversationId, scheduled.message)
      }
    }, scheduled.deliveryTime)
  })

  // Start monitoring for expiration
  startExpirationMonitoring()
}

// Cleanup function
export function cleanupMockInteractions() {
  if (expirationInterval) {
    clearInterval(expirationInterval)
    expirationInterval = null
  }

  // Reset delivery status
  scheduledMessages.forEach((message) => {
    message.delivered = false
  })
}
