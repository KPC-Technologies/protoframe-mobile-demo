// Simple in-memory cache for data files
const dataCache = new Map<string, any>();

export async function getData(page: string) {
  try {
    // Check cache first
    if (dataCache.has(page)) {
      return dataCache.get(page);
    }

    // Dynamically import the data file based on the page parameter
    const dataModule = await import(`../data/${page}`);

    // Get the default export (which should be a function)
    const dataFunction = dataModule.default;

    // Call the function and return its result
    if (typeof dataFunction === "function") {
      const result = dataFunction();

      // Cache the result for future use
      dataCache.set(page, result);

      return result;
    } else {
      return null;
    }
  } catch (error) {
    // Silently fail - not all pages are guaranteed to have a data set
    console.warn(`No data file found for page: ${page}`);
    return null;
  }
}

// Optional: Clear cache function for development
export function clearDataCache() {
  dataCache.clear();
}

// Optional: Preload specific data
export function preloadPageData(page: string) {
  if (!dataCache.has(page)) {
    getData(page);
  }
}
