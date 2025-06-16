"use server"

import { readFile } from "fs/promises"
import path from "path"
import type { Feature } from "@/types"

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

// Features for different screens
export async function getFeatures(screen: string): Promise<Feature[]> {
  const features = await readJsonFile<Record<string, Feature[]>>("data/features.json")
  return features[screen] || features.default
}
