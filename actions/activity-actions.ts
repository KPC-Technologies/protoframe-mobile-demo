"use server";

import type { Activity } from "@/types";

// Activities
export async function getActivities(): Promise<Activity[]> {
  const activities: Activity[] = [
    {
      id: 1,
      type: "like",
      user: {
        name: "Sarah Chen",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      content: "liked your post about AI Infrastructure",
      time: "2h ago",
      icon: "thumbs-up",
      iconBg: "bg-red-500/10",
      iconColor: "text-red-600 dark:text-red-400",
    },
    {
      id: 2,
      type: "comment",
      user: {
        name: "Marcus Rodriguez",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      content: "commented on your founder story",
      time: "5h ago",
      icon: "message-circle",
      iconBg: "bg-blue-500/10",
      iconColor: "text-blue-600 dark:text-blue-400",
    },
    {
      id: 3,
      type: "follow",
      user: {
        name: "Priya Patel",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      content: "started following you",
      time: "1d ago",
      icon: "user-plus",
      iconBg: "bg-green-500/10",
      iconColor: "text-green-600 dark:text-green-400",
    },
    {
      id: 4,
      type: "mention",
      user: {
        name: "Alex Kim",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      content: "mentioned you in a comment",
      time: "2d ago",
      icon: "message-circle",
      iconBg: "bg-purple-500/10",
      iconColor: "text-purple-600 dark:text-purple-400",
    },
    {
      id: 5,
      type: "feature",
      user: {
        name: "ProtoFrame",
        avatar: "/images/protoframe-light.png",
      },
      content: "Your story was featured in Today's Picks",
      time: "3d ago",
      icon: "star",
      iconBg: "bg-amber-500/10",
      iconColor: "text-amber-600 dark:text-amber-400",
    },
  ];

  return activities;
}
