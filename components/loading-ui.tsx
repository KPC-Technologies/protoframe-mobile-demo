export default function LoadingUI({ type }: { type: "hero" | "themes" | "founders" }) {
  switch (type) {
    case "hero":
      return (
        <div className="px-4 py-6">
          <div className="h-48 rounded-2xl bg-gray-200 dark:bg-gray-800 animate-pulse"></div>
        </div>
      )
    case "themes":
      return (
        <div className="px-4 pb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="h-6 w-24 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
            <div className="h-4 w-16 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
          </div>
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex-shrink-0 bg-gray-200 dark:bg-gray-800 rounded-xl h-24 w-[140px] animate-pulse"
              ></div>
            ))}
          </div>
        </div>
      )
    case "founders":
      return (
        <div className="px-4 pb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="h-6 w-40 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
            <div className="h-4 w-16 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gray-200 dark:bg-gray-800 rounded-xl h-32 animate-pulse"></div>
            ))}
          </div>
        </div>
      )
  }
}
