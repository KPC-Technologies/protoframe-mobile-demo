// Common types used across the application
export type HeroCard = {
  id: string
  title: string
  subtitle: string
  description: string
  image: string
  badge?: string
  gradient: string
}

export type Theme = {
  id: string
  title: string
  description: string
  color: string
  bgColor: string
}

export type Founder = {
  id: string
  name: string
  title: string
  company: string
  avatar: string
  signal: string
  signalType: "trending" | "hot" | "rising"
}

export type Connection = {
  id: string
  name: string
  title: string
  avatar: string
  lastMessage?: string
  time?: string
  unread?: boolean
  unreadCount?: number // NEW: Number of unread messages
  online: boolean
  _timestamp?: number // Internal timestamp for updates
}

export type Message = {
  id: string
  senderId: string
  content: string
  timestamp: string
  type: "text" | "image" | "file"
  isRead?: boolean // NEW: Track read status of individual messages
}

export type Conversation = {
  user: {
    id: string
    name: string
    title: string
    avatar: string
    online: boolean
  }
  messages: Message[]
  unreadCount?: number // NEW: Track unread count at conversation level
}

export type Activity = {
  id: number
  type: "like" | "comment" | "follow" | "mention" | "feature"
  user: {
    name: string
    avatar: string
  }
  content: string
  time: string
  icon: string
  iconBg: string
  iconColor: string
}

export type MenuItem = {
  id: string
  label: string
  icon: string
  path: string
  iconBg: string
  iconColor: string
  showChevron?: boolean
}

export type Feature = {
  icon: string
  bgColor: string
  iconColor: string
  title: string
  subtitle: string
  description: string
}

// Store types
export type StoreItem<T = any> = {
  id: string
  data: T
  timestamp: number
  expiresAt?: number
}

export type StoreConfig = {
  name: string
  version: number
  stores: {
    persistent: string
    temporary: string
  }
}

export type TempStoreOptions = {
  ttl?: number // Time to live in milliseconds
}

// Search types
export type SearchResult = {
  founders: Founder[]
  themes: Theme[]
  total: number
}
