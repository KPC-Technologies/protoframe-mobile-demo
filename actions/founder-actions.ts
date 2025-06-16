"use server";

import type { Founder } from "@/types";

// Founders
export async function getFounders(): Promise<Founder[]> {
  const founders: Founder[] = [
    {
      id: "alex-morgan",
      name: "Alex Morgan",
      title: "CEO",
      company: "InnovateTech Solutions",
      profile_url: "/profile/alex-morgan",
    },
    {
      id: "sarah-chen",
      name: "Sarah Chen",
      title: "CTO",
      company: "Global Dynamics Corp",
      profile_url: "/profile/sarah-chen",
    },
    {
      id: "david-lee",
      name: "David Lee",
      title: "Founder",
      company: "Pioneer Ventures",
      profile_url: "/profile/david-lee",
    },
    {
      id: "emily-rodriguez",
      name: "Emily Rodriguez",
      title: "President",
      company: "Apex Innovations",
      profile_url: "/profile/emily-rodriguez",
    },
    {
      id: "kevin-nguyen",
      name: "Kevin Nguyen",
      title: "Managing Director",
      company: "Strategic Growth Partners",
      profile_url: "/profile/kevin-nguyen",
    },
  ];

  return founders;
}
