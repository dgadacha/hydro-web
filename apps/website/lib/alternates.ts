import type { Metadata } from "next";
import { locales, type Locale } from "./i18n";

/** The canonical address of a page in its language, and its other languages (hreflang). */
export function alternates(locale: Locale, path = ""): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const other of locales) languages[other] = `/${other}${path}`;
  languages["x-default"] = `/en${path}`;
  return { canonical: `/${locale}${path}`, languages };
}
