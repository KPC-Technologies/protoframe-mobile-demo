export default function getCreateData() {
  return {
    features: [
      {
        icon: "plus",
        bgColor: "bg-green-500/10",
        iconColor: "text-green-600 dark:text-green-400",
        title: "Quick Creation",
        subtitle: "Instant note creation",
        description:
          "Create new notes instantly with our streamlined creation interface.",
      },
      {
        icon: "tag",
        bgColor: "bg-purple-500/10",
        iconColor: "text-purple-600 dark:text-purple-400",
        title: "Smart Tagging",
        subtitle: "Organize as you write",
        description:
          "Add tags while creating notes for better organization and searchability.",
      },
      {
        icon: "zap",
        bgColor: "bg-orange-500/10",
        iconColor: "text-orange-600 dark:text-orange-400",
        title: "Quick Actions",
        subtitle: "Productivity boosters",
        description:
          "Use quick actions to insert bullet points, lists, dividers, and dates instantly.",
      },
    ],
  };
}
