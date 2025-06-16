"use server"

import { readFile } from "fs/promises"
import path from "path"
import type { MenuItem } from "@/types"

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

// Menu Items
export async function getMenuItems(): Promise<MenuItem[]> {
  return readJsonFile<MenuItem[]>("data/menu-items.json")
}
