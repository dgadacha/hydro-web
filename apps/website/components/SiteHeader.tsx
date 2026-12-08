import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { ThemeSwitch } from "./ThemeSwitch";

export function SiteHeader({ locale, t }: { locale: Locale; t: Dictionary }) {
  const sections = [
    { id: "why", label: t.nav.why },
    { id: "create", label: t.nav.create },
    { id: "roadmap", label: t.nav.roadmap },
    { id: "faq", label: t.nav.faq },
  ];
  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-surface/80 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only rounded-md bg-accent px-3 py-2 text-accent-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-3"
      >
        {t.nav.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
        <Link href={`/${locale}`} aria-label={t.nav.home} className="h-7 shrink-0">
          <Logo className="h-7" priority />
        </Link>
        <nav aria-label={t.nav.label} className="hidden flex-1 items-center gap-5 text-sm text-ink-soft lg:flex">
          {sections.map((section) => (
            <a key={section.id} href={`/${locale}#${section.id}`} className="transition-colors hover:text-ink">
              {section.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <a
            href={locale === "fr" ? site.docsFr : site.docs}
            className="hidden text-sm text-ink-soft transition-colors hover:text-ink sm:inline"
          >
            {t.nav.docs}
          </a>
          <a
            href={site.github}
            className="hidden text-sm text-ink-soft transition-colors hover:text-ink sm:inline"
          >
            {t.nav.github}
          </a>
          <LanguageSwitch locale={locale} label={t.nav.language} />
          <ThemeSwitch
            labels={{
              theme: t.nav.theme,
              auto: t.nav.themeSystem,
              light: t.nav.themeLight,
              dark: t.nav.themeDark,
            }}
          />
        </div>
      </div>
    </header>
  );
}
