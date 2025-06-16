"use server";

import type { Feature } from "@/types";

// Features for different screens
export async function getFeatures(screen: string): Promise<Feature[]> {
  type FeatureMap = {
    [key: string]: Feature[];
  };

  const features = {
    discover: [
      {
        icon: "zap",
        bgColor: "bg-purple-500/10",
        iconColor: "text-purple-600 dark:text-purple-400",
        title: "Curated Discovery",
        subtitle: "AI-powered recommendations",
        description:
          "Our algorithm surfaces the most relevant founder stories and insights based on your interests and reading patterns.",
      },
      {
        icon: "eye",
        bgColor: "bg-blue-500/10",
        iconColor: "text-blue-600 dark:text-blue-400",
        title: "Real-time Signals",
        subtitle: "Live founder updates",
        description:
          "Get instant notifications about funding rounds, product launches, and major milestones from the founders you follow.",
      },
      {
        icon: "smartphone",
        bgColor: "bg-green-500/10",
        iconColor: "text-green-600 dark:text-green-400",
        title: "Mobile-First Design",
        subtitle: "Optimized for discovery",
        description:
          "Swipe through stories, save for later, and discover new founders with an interface designed for mobile consumption.",
      },
    ],
    search: [
      {
        icon: "shield",
        bgColor: "bg-indigo-500/10",
        iconColor: "text-indigo-600 dark:text-indigo-400",
        title: "Smart Search",
        subtitle: "Find exactly what you need",
        description:
          "Search across founder profiles, company data, funding information, and story content with intelligent filtering.",
      },
      {
        icon: "zap",
        bgColor: "bg-amber-500/10",
        iconColor: "text-amber-600 dark:text-amber-400",
        title: "Quick Filters",
        subtitle: "Narrow your results",
        description:
          "Use pre-defined filters or create your own to quickly find the most relevant founders and companies.",
      },
    ],
    messages: [
      {
        icon: "fingerprint",
        bgColor: "bg-teal-500/10",
        iconColor: "text-teal-600 dark:text-teal-400",
        title: "Secure Messaging",
        subtitle: "Private conversations",
        description:
          "Connect directly with founders and investors through our secure, end-to-end encrypted messaging platform.",
      },
      {
        icon: "wifi-off",
        bgColor: "bg-violet-500/10",
        iconColor: "text-violet-600 dark:text-violet-400",
        title: "Offline Support",
        subtitle: "Never miss a message",
        description:
          "Messages are cached locally so you can read them even when you're offline, and they'll sync when you reconnect.",
      },
    ],
    connect: [
      {
        icon: "qr-code",
        bgColor: "bg-blue-500/10",
        iconColor: "text-blue-600 dark:text-blue-400",
        title: "Quick Connect",
        subtitle: "Instant networking",
        description:
          "Share your profile instantly with QR codes, NFC taps, or proximity sharing for seamless networking at events.",
      },
      {
        icon: "shield",
        bgColor: "bg-green-500/10",
        iconColor: "text-green-600 dark:text-green-400",
        title: "Privacy First",
        subtitle: "Control your visibility",
        description:
          "Choose what information to share and with whom. Your networking preferences are always under your control.",
      },
    ],
    activity: [
      {
        icon: "eye",
        bgColor: "bg-amber-500/10",
        iconColor: "text-amber-600 dark:text-amber-400",
        title: "Real-time Updates",
        subtitle: "Stay in the loop",
        description:
          "Get instant notifications about interactions, mentions, and updates from your network of founders and investors.",
      },
      {
        icon: "zap",
        bgColor: "bg-purple-500/10",
        iconColor: "text-purple-600 dark:text-purple-400",
        title: "Smart Filtering",
        subtitle: "Focus on what matters",
        description:
          "Our AI prioritizes the most important activities and interactions so you never miss critical opportunities.",
      },
    ],
    more: [
      {
        icon: "wifi-off",
        bgColor: "bg-red-500/10",
        iconColor: "text-red-600 dark:text-red-400",
        title: "Your Journey",
        subtitle: "Track your progress",
        description:
          "View your reading history, saved content, and personalized recommendations based on your interests.",
      },
      {
        icon: "shield",
        bgColor: "bg-emerald-500/10",
        iconColor: "text-emerald-600 dark:text-emerald-400",
        title: "Privacy Controls",
        subtitle: "Manage your data",
        description:
          "Control what information is shared with others and how your data is used to personalize your experience.",
      },
    ],
    default: [
      {
        icon: "smartphone",
        bgColor: "bg-purple-500/10",
        iconColor: "text-purple-600 dark:text-purple-400",
        title: "Mobile-First Framework",
        subtitle: "Built for modern apps",
        description:
          "ProtoFrame provides a solid foundation for building responsive, fast, and secure mobile applications with modern web technologies.",
      },
    ],
  } as FeatureMap;

  return features[screen] || features.default;
}
