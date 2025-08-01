export default function getNoteData() {
  return {
    features: [
      {
        icon: "edit-3",
        bgColor: "bg-blue-500/10",
        iconColor: "text-blue-600 dark:text-blue-400",
        title: "Rich Editing",
        subtitle: "Full editing capabilities",
        description:
          "Edit titles, content, and tags with our intuitive editing interface.",
      },
      {
        icon: "tag",
        bgColor: "bg-purple-500/10",
        iconColor: "text-purple-600 dark:text-purple-400",
        title: "Dynamic Tagging",
        subtitle: "Organize on the fly",
        description:
          "Add, remove, and manage tags to keep your notes perfectly organized.",
      },
      {
        icon: "share-2",
        bgColor: "bg-green-500/10",
        iconColor: "text-green-600 dark:text-green-400",
        title: "Share & Export",
        subtitle: "Collaborate easily",
        description:
          "Share notes with others or export them in various formats.",
      },
    ],
  };
}
