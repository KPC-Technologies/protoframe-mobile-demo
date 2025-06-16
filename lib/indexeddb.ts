import type { StoreItem, StoreConfig, TempStoreOptions } from "@/types"

const DB_CONFIG: StoreConfig = {
  name: "FrontlineDB",
  version: 1,
  stores: {
    persistent: "persistent_store",
    temporary: "temporary_store",
  },
}

class IndexedDBManager {
  private db: IDBDatabase | null = null
  private initPromise: Promise<void> | null = null

  async init(): Promise<void> {
    if (this.initPromise) {
      return this.initPromise
    }

    this.initPromise = new Promise((resolve, reject) => {
      if (typeof window === "undefined") {
        reject(new Error("IndexedDB is not available in server environment"))
        return
      }

      const request = indexedDB.open(DB_CONFIG.name, DB_CONFIG.version)

      request.onerror = () => {
        reject(new Error("Failed to open IndexedDB"))
      }

      request.onsuccess = () => {
        this.db = request.result
        this.cleanupExpiredItems()
        resolve()
      }

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result

        // Create persistent store
        if (!db.objectStoreNames.contains(DB_CONFIG.stores.persistent)) {
          const persistentStore = db.createObjectStore(DB_CONFIG.stores.persistent, { keyPath: "id" })
          persistentStore.createIndex("timestamp", "timestamp", { unique: false })
        }

        // Create temporary store
        if (!db.objectStoreNames.contains(DB_CONFIG.stores.temporary)) {
          const tempStore = db.createObjectStore(DB_CONFIG.stores.temporary, { keyPath: "id" })
          tempStore.createIndex("timestamp", "timestamp", { unique: false })
          tempStore.createIndex("expiresAt", "expiresAt", { unique: false })
        }
      }
    })

    return this.initPromise
  }

  private async ensureDB(): Promise<IDBDatabase> {
    if (!this.db) {
      await this.init()
    }
    if (!this.db) {
      throw new Error("Database not initialized")
    }
    return this.db
  }

  // Persistent store methods
  async setItem<T>(key: string, data: T): Promise<void> {
    const db = await this.ensureDB()
    const transaction = db.transaction([DB_CONFIG.stores.persistent], "readwrite")
    const store = transaction.objectStore(DB_CONFIG.stores.persistent)

    const item: StoreItem<T> = {
      id: key,
      data,
      timestamp: Date.now(),
    }

    return new Promise((resolve, reject) => {
      const request = store.put(item)
      request.onsuccess = () => resolve()
      request.onerror = () => reject(new Error(`Failed to store item: ${key}`))
    })
  }

  async getItem<T>(key: string): Promise<T | null> {
    const db = await this.ensureDB()
    const transaction = db.transaction([DB_CONFIG.stores.persistent], "readonly")
    const store = transaction.objectStore(DB_CONFIG.stores.persistent)

    return new Promise((resolve, reject) => {
      const request = store.get(key)
      request.onsuccess = () => {
        const result = request.result as StoreItem<T> | undefined
        resolve(result ? result.data : null)
      }
      request.onerror = () => reject(new Error(`Failed to get item: ${key}`))
    })
  }

  async removeItem(key: string): Promise<void> {
    const db = await this.ensureDB()
    const transaction = db.transaction([DB_CONFIG.stores.persistent], "readwrite")
    const store = transaction.objectStore(DB_CONFIG.stores.persistent)

    return new Promise((resolve, reject) => {
      const request = store.delete(key)
      request.onsuccess = () => resolve()
      request.onerror = () => reject(new Error(`Failed to remove item: ${key}`))
    })
  }

  async getAllKeys(): Promise<string[]> {
    const db = await this.ensureDB()
    const transaction = db.transaction([DB_CONFIG.stores.persistent], "readonly")
    const store = transaction.objectStore(DB_CONFIG.stores.persistent)

    return new Promise((resolve, reject) => {
      const request = store.getAllKeys()
      request.onsuccess = () => resolve(request.result as string[])
      request.onerror = () => reject(new Error("Failed to get all keys"))
    })
  }

  // Temporary store methods
  async setTempItem<T>(key: string, data: T, options: TempStoreOptions = {}): Promise<void> {
    const db = await this.ensureDB()
    const transaction = db.transaction([DB_CONFIG.stores.temporary], "readwrite")
    const store = transaction.objectStore(DB_CONFIG.stores.temporary)

    const ttl = options.ttl || 7 * 24 * 60 * 60 * 1000 // Default 7 days
    const expiresAt = Date.now() + ttl

    const item: StoreItem<T> = {
      id: key,
      data,
      timestamp: Date.now(),
      expiresAt,
    }

    return new Promise((resolve, reject) => {
      const request = store.put(item)
      request.onsuccess = () => resolve()
      request.onerror = () => reject(new Error(`Failed to store temp item: ${key}`))
    })
  }

  async getTempItem<T>(key: string): Promise<T | null> {
    const db = await this.ensureDB()
    const transaction = db.transaction([DB_CONFIG.stores.temporary], "readonly")
    const store = transaction.objectStore(DB_CONFIG.stores.temporary)

    return new Promise((resolve, reject) => {
      const request = store.get(key)
      request.onsuccess = () => {
        const result = request.result as StoreItem<T> | undefined

        if (!result) {
          resolve(null)
          return
        }

        // Check if item has expired
        if (result.expiresAt && Date.now() > result.expiresAt) {
          // Remove expired item
          this.removeTempItem(key)
          resolve(null)
          return
        }

        resolve(result.data)
      }
      request.onerror = () => reject(new Error(`Failed to get temp item: ${key}`))
    })
  }

  async removeTempItem(key: string): Promise<void> {
    const db = await this.ensureDB()
    const transaction = db.transaction([DB_CONFIG.stores.temporary], "readwrite")
    const store = transaction.objectStore(DB_CONFIG.stores.temporary)

    return new Promise((resolve, reject) => {
      const request = store.delete(key)
      request.onsuccess = () => resolve()
      request.onerror = () => reject(new Error(`Failed to remove temp item: ${key}`))
    })
  }

  async getAllTempKeys(): Promise<string[]> {
    const db = await this.ensureDB()
    const transaction = db.transaction([DB_CONFIG.stores.temporary], "readonly")
    const store = transaction.objectStore(DB_CONFIG.stores.temporary)

    return new Promise((resolve, reject) => {
      const request = store.getAllKeys()
      request.onsuccess = () => resolve(request.result as string[])
      request.onerror = () => reject(new Error("Failed to get all temp keys"))
    })
  }

  // Cleanup expired items
  private async cleanupExpiredItems(): Promise<void> {
    try {
      const db = await this.ensureDB()
      const transaction = db.transaction([DB_CONFIG.stores.temporary], "readwrite")
      const store = transaction.objectStore(DB_CONFIG.stores.temporary)
      const index = store.index("expiresAt")

      const now = Date.now()
      const range = IDBKeyRange.upperBound(now)

      const request = index.openCursor(range)
      request.onsuccess = (event) => {
        const cursor = (event.target as IDBRequest).result
        if (cursor) {
          cursor.delete()
          cursor.continue()
        }
      }
    } catch (error) {
      console.error("Failed to cleanup expired items:", error)
    }
  }

  // Clear all data
  async clearAll(): Promise<void> {
    const db = await this.ensureDB()
    const transaction = db.transaction([DB_CONFIG.stores.persistent, DB_CONFIG.stores.temporary], "readwrite")

    const persistentStore = transaction.objectStore(DB_CONFIG.stores.persistent)
    const tempStore = transaction.objectStore(DB_CONFIG.stores.temporary)

    return new Promise((resolve, reject) => {
      let completed = 0
      const total = 2

      const checkComplete = () => {
        completed++
        if (completed === total) resolve()
      }

      const persistentRequest = persistentStore.clear()
      persistentRequest.onsuccess = checkComplete
      persistentRequest.onerror = () => reject(new Error("Failed to clear persistent store"))

      const tempRequest = tempStore.clear()
      tempRequest.onsuccess = checkComplete
      tempRequest.onerror = () => reject(new Error("Failed to clear temporary store"))
    })
  }
}

// Singleton instance
export const dbManager = new IndexedDBManager()
