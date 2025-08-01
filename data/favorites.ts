export default function getFavoritesData() {
  return {
    features: [
      {
        icon: "star",
        bgColor: "bg-yellow-500/10",
        iconColor: "text-yellow-600 dark:text-yellow-400",
        title: "Quick Access",
        subtitle: "Instant favorites",
        description:
          "Access your most important notes instantly with the favorites system.",
      },
      {
        icon: "filter",
        bgColor: "bg-purple-500/10",
        iconColor: "text-purple-600 dark:text-purple-400",
        title: "Smart Filtering",
        subtitle: "Organized view",
        description:
          "Filter and sort your favorite notes by date, tags, or content type.",
      },
      {
        icon: "bookmark",
        bgColor: "bg-blue-500/10",
        iconColor: "text-blue-600 dark:text-blue-400",
        title: "Bookmark System",
        subtitle: "Never lose important notes",
        description:
          "Mark notes as favorites to create your personal knowledge base.",
      },
    ],
  };
}
