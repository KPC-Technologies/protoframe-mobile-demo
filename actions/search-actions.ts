"use server";

import type { SearchResult, Founder, Theme } from "@/types";
import { founders } from "@/data/founders";
import { themes } from "@/data/themes";

// Helper function to read JSON files
async function readJsonFile<T>(filePath: string): Promise<T> {
  try {
    return (filePath === "data/founders.json" ? founders : themes) as T; // Return mock data directly for now
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error);
    throw new Error(`Failed to read data from ${filePath}`);
  }
}

// Search functionality
export async function searchContent(query: string): Promise<SearchResult> {
  // Keep minimal delay for search to feel responsive
  await new Promise((resolve) => setTimeout(resolve, 100));

  if (!query || query.trim() === "") {
    return {
      founders: [],
      themes: [],
      total: 0,
    };
  }

  const queryLower = query.toLowerCase();
  const founders = await readJsonFile<Founder[]>("data/founders.json");
  const themes = await readJsonFile<Theme[]>("data/themes.json");

  const matchedFounders = founders.filter(
    (founder) =>
      founder.name.toLowerCase().includes(queryLower) ||
      founder.company.toLowerCase().includes(queryLower) ||
      (founder.signal?.toLowerCase() ?? "").includes(queryLower)
  );

  const matchedThemes = themes.filter(
    (theme) =>
      theme.title.toLowerCase().includes(queryLower) ||
      theme.description.toLowerCase().includes(queryLower)
  );

  return {
    founders: matchedFounders,
    themes: matchedThemes,
    total: matchedFounders.length + matchedThemes.length,
  };
}
