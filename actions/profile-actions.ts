"use server"

import { readFile } from "fs/promises"
import path from "path"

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

// Get profile by vanity ID
export async function getProfile(vanityId: string) {
  const profiles = await readJsonFile<Record<string, any>>("data/profiles.json")
  return profiles[vanityId] || null
}

// Get all profiles
export async function getAllProfiles() {
  return readJsonFile<Record<string, any>>("data/profiles.json")
}
