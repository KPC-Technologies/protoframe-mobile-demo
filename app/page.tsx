import { getHeroCards } from "@/actions/hero-actions";
import { getThemes } from "@/actions/theme-actions";
import { getFounders } from "@/actions/founder-actions";
import HeroSection from "../components/hero-section";
import ThemesSection from "../components/themes-section";
import FoundersSection from "../components/founders-section";
import { Search } from "lucide-react";
import Link from "next/link";
import AppLogo from "../components/app-logo";

export default async function DiscoverPage() {
  // Fetch all data at the page level
  const [heroCards, themes, founders] = await Promise.all([
    getHeroCards(),
    getThemes(),
    getFounders(),
  ]);

  return (
    <div className="h-full bg-background overflow-y-auto modern-scrollbar">
      {/* Compact Header with Logo */}
      <div className="bg-card px-4 py-3 border-b border-border">
        <div className="flex items-center justify-between">
          <AppLogo width={100} height={32} />
          <Link
            href="/search"
            className="w-9 h-9 bg-secondary rounded-full flex items-center justify-center hover:bg-secondary/80 transition-colors"
          >
            <Search className="w-4 h-4 text-secondary-foreground" />
          </Link>
        </div>
      </div>

      {/* Hero  Section */}
      <HeroSection heroCards={heroCards} />

      {/* Themes Section */}
      <ThemesSection themes={themes} />

      {/* Trending Founders */}
      <FoundersSection founders={founders} />
    </div>
  );
}
