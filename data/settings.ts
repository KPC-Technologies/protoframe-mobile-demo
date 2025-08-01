export default function getSettingsData() {
  return {
    features: [
      {
        icon: "palette",
        bgColor: "bg-purple-500/10",
        iconColor: "text-purple-600 dark:text-purple-400",
        title: "Theme Customization",
        subtitle: "Personalize your experience",
        description:
          "Choose between light and dark themes with customizable appearance settings.",
      },
      {
        icon: "shield",
        bgColor: "bg-blue-500/10",
        iconColor: "text-blue-600 dark:text-blue-400",
        title: "Privacy & Security",
        subtitle: "Keep your notes safe",
        description:
          "Set up PIN protection, biometric locks, and secure your personal data.",
      },
      {
        icon: "database",
        bgColor: "bg-green-500/10",
        iconColor: "text-green-600 dark:text-green-400",
        title: "Data Management",
        subtitle: "Control your data",
        description:
          "Export your notes, manage storage, and configure backup preferences.",
      },
    ],
  };
}
