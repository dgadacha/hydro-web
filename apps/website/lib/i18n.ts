// The languages of the site and how the first one is chosen.
// Pure functions only: the proxy and the tests use them.

export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

// The cookie that keeps the language a visitor chose with the switch.
export const localeCookie = "hydro-lang";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "fr";
}

/**
 * The language of a first visit: the one chosen before (cookie), else the
 * first of ours in the browser's Accept-Language, by weight, else English.
 * The same inputs always give the same language.
 */
export function chooseLocale(acceptLanguage: string | null, cookie: string | undefined): Locale {
  if (isLocale(cookie)) return cookie;
  if (!acceptLanguage) return defaultLocale;
  const ranked = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const weight = q ? Number.parseFloat(q.slice(2)) : 1;
      return { language: tag.toLowerCase().split("-")[0], weight: Number.isNaN(weight) ? 0 : weight, index };
    })
    .filter((entry) => entry.weight > 0)
    .sort((a, b) => b.weight - a.weight || a.index - b.index);
  const found = ranked.find((entry) => isLocale(entry.language));
  return found && isLocale(found.language) ? found.language : defaultLocale;
}

/** The same page in another language: /fr/legal becomes /en/legal. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const parts = pathname.split("/");
  if (isLocale(parts[1])) {
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  }
  return `/${target}${pathname === "/" ? "" : pathname}`;
}
