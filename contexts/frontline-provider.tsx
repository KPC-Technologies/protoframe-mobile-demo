"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState, useCallback, useRef } from "react"
import { dbManager } from "@/lib/indexeddb"
import type { TempStoreOptions } from "@/types"

interface FrontlineContextType {
  isReady: boolean
  error: string | null
}

interface StoreHooks {
  // Persistent store hooks
  useStore: <T>(
    key: string,
    defaultValue?: T,
  ) => {
    data: T | null
    setData: (value: T) => Promise<void>
    removeData: () => Promise<void>
    loading: boolean
    error: string | null
  }

  // Temporary store hooks
  useTempStore: <T>(
    key: string,
    options?: TempStoreOptions,
    defaultValue?: T,
  ) => {
    data: T | null
    setData: (value: T, tempOptions?: TempStoreOptions) => Promise<void>
    removeData: () => Promise<void>
    loading: boolean
    error: string | null
  }
}

const FrontlineContext = createContext<FrontlineContextType | null>(null)

export function FrontlineProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function initDB() {
      try {
        await dbManager.init()
        setIsReady(true)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to initialize database")
      }
    }

    initDB()
  }, [])

  const value: FrontlineContextType = {
    isReady,
    error,
  }

  return <FrontlineContext.Provider value={value}>{children}</FrontlineContext.Provider>
}

export function useFrontline(): FrontlineContextType {
  const context = useContext(FrontlineContext)
  if (!context) {
    throw new Error("useFrontline must be used within a FrontlineProvider")
  }
  return context
}

// Persistent store hook
export function useStore<T>(key: string, defaultValue?: T) {
  const { isReady } = useFrontline()
  const [data, setDataState] = useState<T | null>(defaultValue || null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Use refs to store the key and options to prevent recreating functions
  const keyRef = useRef(key)
  const defaultValueRef = useRef(defaultValue)

  // Update refs when values change
  useEffect(() => {
    keyRef.current = key
    defaultValueRef.current = defaultValue
  }, [key, defaultValue])

  // Load data on mount
  useEffect(() => {
    if (!isReady) return

    async function loadData() {
      try {
        setLoading(true)
        const storedData = await dbManager.getItem<T>(keyRef.current)
        setDataState(storedData || defaultValueRef.current || null)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load data")
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [isReady]) // Only depend on isReady

  // Stable setData function
  const setData = useCallback(
    async (value: T) => {
      try {
        setError(null)
        await dbManager.setItem(keyRef.current, value)
        setDataState(value)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to save data")
        throw err
      }
    },
    [], // No dependencies - uses refs
  )

  // Stable removeData function
  const removeData = useCallback(async () => {
    try {
      setError(null)
      await dbManager.removeItem(keyRef.current)
      setDataState(defaultValueRef.current || null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to remove data")
      throw err
    }
  }, []) // No dependencies - uses refs

  return {
    data,
    setData,
    removeData,
    loading,
    error,
  }
}

// Temporary store hook
export function useTempStore<T>(key: string, options: TempStoreOptions = {}, defaultValue?: T) {
  const { isReady } = useFrontline()
  const [data, setDataState] = useState<T | null>(defaultValue || null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Use refs to store the key and options to prevent recreating functions
  const keyRef = useRef(key)
  const optionsRef = useRef(options)
  const defaultValueRef = useRef(defaultValue)

  // Update refs when values change
  useEffect(() => {
    keyRef.current = key
    optionsRef.current = options
    defaultValueRef.current = defaultValue
  }, [key, options, defaultValue])

  // Load data on mount
  useEffect(() => {
    if (!isReady) return

    async function loadData() {
      try {
        setLoading(true)
        const storedData = await dbManager.getTempItem<T>(keyRef.current)
        setDataState(storedData || defaultValueRef.current || null)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load temp data")
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [isReady]) // Only depend on isReady

  // Stable setData function
  const setData = useCallback(
    async (value: T, tempOptions?: TempStoreOptions) => {
      try {
        setError(null)
        const finalOptions = { ...optionsRef.current, ...tempOptions }
        await dbManager.setTempItem(keyRef.current, value, finalOptions)
        setDataState(value)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to save temp data")
        throw err
      }
    },
    [], // No dependencies - uses refs
  )

  // Stable removeData function
  const removeData = useCallback(async () => {
    try {
      setError(null)
      await dbManager.removeTempItem(keyRef.current)
      setDataState(defaultValueRef.current || null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to remove temp data")
      throw err
    }
  }, []) // No dependencies - uses refs

  return {
    data,
    setData,
    removeData,
    loading,
    error,
  }
}
