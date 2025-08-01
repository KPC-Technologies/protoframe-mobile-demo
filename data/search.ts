export default function getSearchData() {
  return {
    features: [
      {
        icon: "search",
        bgColor: "bg-blue-500/10",
        iconColor: "text-blue-600 dark:text-blue-400",
        title: "Smart Search",
        subtitle: "Find anything instantly",
        description:
          "Search through titles, content, and tags with intelligent matching algorithms.",
      },
      {
        icon: "filter",
        bgColor: "bg-purple-500/10",
        iconColor: "text-purple-600 dark:text-purple-400",
        title: "Advanced Filters",
        subtitle: "Precise results",
        description:
          "Filter by tags, favorites, and date ranges to find exactly what you need.",
      },
      {
        icon: "target",
        bgColor: "bg-green-500/10",
        iconColor: "text-green-600 dark:text-green-400",
        title: "Real-time Results",
        subtitle: "Instant feedback",
        description:
          "See search results update in real-time as you type and apply filters.",
      },
    ],
  };
}
