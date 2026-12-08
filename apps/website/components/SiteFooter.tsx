import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function SiteFooter({ locale, t }: { locale: Locale; t: Dictionary }) {
  const linkClass = "text-ink-soft transition-colors hover:text-ink";
  return (
    <footer className="border-t border-line bg-surface-soft">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-2">
          <p className="font-semibold text-ink">{t.footer.by}</p>
          <p className="text-ink-soft">{t.footer.tagline}</p>
        </div>
        <div className="space-y-2">
          <p className="font-semibold text-ink">{t.footer.contact}</p>
          <p>
            <a href={`mailto:${site.email}`} className={linkClass}>
              {site.email}
            </a>
          </p>
        </div>
        <div className="space-y-2">
          <p className="font-semibold text-ink">{t.footer.follow}</p>
          <ul className="space-y-1.5">
            <li>
              <a href={site.youtube} className={linkClass}>
                YouTube
              </a>
            </li>
            <li>
              <a href={site.tiktok} className={linkClass}>
                TikTok
              </a>
            </li>
            <li>
              <a href={site.github} className={linkClass}>
                GitHub
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-2">
          <p className="font-semibold text-ink">{t.footer.about}</p>
          <ul className="space-y-1.5">
            <li>
              <a href={locale === "fr" ? site.docsFr : site.docs} className={linkClass}>
                {t.nav.docs}
              </a>
            </li>
            <li>
              <Link href={`/${locale}/legal`} className={linkClass}>
                {t.footer.legal}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/privacy`} className={linkClass}>
                {t.footer.privacy}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-ink-soft">
          © {new Date().getFullYear()} Deedoo Labs. {t.footer.notAffiliated}
        </p>
      </div>
    </footer>
  );
}
