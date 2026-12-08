"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeCookie, switchLocalePath, type Locale } from "@/lib/i18n";

const names: Record<Locale, string> = { en: "English", fr: "Français" };

/** Keeps the chosen language for a year: the next visit to / opens it. */
function remember(target: Locale) {
  document.cookie = `${localeCookie}=${target}; path=/; max-age=31536000; samesite=lax`;
}

/** EN and FR: the same page in the other language. */
export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="flex items-center gap-0.5 text-sm font-medium">
      {(["en", "fr"] as const).map((target) => (
        <Link
          key={target}
          href={switchLocalePath(pathname, target)}
          hrefLang={target}
          lang={target}
          aria-label={names[target]}
          aria-current={target === locale ? "true" : undefined}
          onClick={() => remember(target)}
          className={`rounded-md px-2 py-1 uppercase transition-colors ${
            target === locale ? "text-ink" : "text-ink-soft hover:text-ink"
          }`}
        >
          {target}
        </Link>
      ))}
    </nav>
  );
}
