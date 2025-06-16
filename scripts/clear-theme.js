// Script to clear theme preferences for testing
console.log("Clearing theme preferences...")

// Clear localStorage
if (typeof localStorage !== "undefined") {
  localStorage.removeItem("protoframe-theme")
  console.log("Cleared protoframe-theme from localStorage")
} else {
  console.log("localStorage not available")
}

// Check system preference
if (typeof window !== "undefined" && window.matchMedia) {
  const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches
  console.log("System prefers dark mode:", isDarkMode)
} else {
  console.log("matchMedia not available")
}

console.log("Theme preferences cleared. Refresh the page to test default behavior.")
