import Link from "next/link";
import { getDictionary, pageLocale } from "./dictionaries";

export default async function NotFound() {
  const locale = await pageLocale();
  const t = await getDictionary();
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-5 py-28 text-center">
      <p className="text-sm font-medium text-ink-soft">404</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{t.notFound.title}</h1>
      <p className="mt-4 text-lg text-ink-soft">{t.notFound.text}</p>
      <Link
        href={`/${locale}`}
        className="mt-10 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
      >
        {t.notFound.home}
      </Link>
    </div>
  );
}
