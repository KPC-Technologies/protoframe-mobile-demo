import type { Theme } from "../lib/data"
import Link from "next/link"

export default function ThemesSection({ themes }: { themes: Theme[] }) {
  return (
    <div className="px-4 pb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold heading-contrast">Themes</h3>
        <Link href="/themes" className="text-primary text-sm font-medium">
          See all
        </Link>
      </div>

      <div className="flex space-x-3 overflow-x-auto pb-2">
        {themes.map((theme) => (
          <Link
            key={theme.id}
            href={`/themes/${theme.id}`}
            className={`flex-shrink-0 ${theme.bgColor} rounded-xl p-4 min-w-[140px] text-left`}
          >
            <h4 className={`font-semibold text-sm ${theme.color} mb-1`}>{theme.title}</h4>
            <p className="text-xs subheading-contrast">{theme.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
