export default function getNotesData() {
  return {
    features: [
      {
        icon: "file-text",
        bgColor: "bg-purple-500/10",
        iconColor: "text-purple-600 dark:text-purple-400",
        title: "Smart Notes",
        subtitle: "AI-powered organization",
        description:
          "Create, edit, and organize your notes with intelligent tagging and search capabilities.",
      },
      {
        icon: "star",
        bgColor: "bg-yellow-500/10",
        iconColor: "text-yellow-600 dark:text-yellow-400",
        title: "Favorites",
        subtitle: "Quick access",
        description:
          "Star important notes for instant access and keep your most valuable content at your fingertips.",
      },
      {
        icon: "search",
        bgColor: "bg-blue-500/10",
        iconColor: "text-blue-600 dark:text-blue-400",
        title: "Advanced Search",
        subtitle: "Find anything instantly",
        description:
          "Search through titles, content, and tags with powerful filtering and sorting options.",
      },
    ],
  };
}
