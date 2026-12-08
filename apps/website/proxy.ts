import { NextResponse, type NextRequest } from "next/server";
import { chooseLocale, isLocale, localeCookie } from "./lib/i18n";

// Every page lives under /en or /fr. A path without a language goes to the
// same path in the visitor's language: the one chosen before, else the
// browser's, else English.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (isLocale(first)) return;

  const locale = chooseLocale(
    request.headers.get("accept-language"),
    request.cookies.get(localeCookie)?.value,
  );
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Not the files Next.js serves, nor the files of public/ and app/ (they have a dot).
  matcher: ["/((?!_next|.*\\..*).*)"],
};
