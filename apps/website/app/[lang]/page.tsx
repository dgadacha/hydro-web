import type { Metadata } from "next";
import Image from "next/image";
import { Logo } from "@/components/Logo";
import { alternates } from "@/lib/alternates";
import { site } from "@/lib/site";
import studioWindow from "@/public/images/studio-window.png";
import { getDictionary, pageLocale } from "./dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: alternates(await pageLocale()) };
}

function SectionTitle({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {lead ? <p className="mt-4 text-lg leading-relaxed text-ink-soft">{lead}</p> : null}
    </div>
  );
}

export default async function Home() {
  const t = await getDictionary();
  const rule = t.create.rule;
  const ruleLines = [
    { word: rule.when, text: rule.whenText },
    { word: rule.if, text: rule.ifText },
    { word: rule.then, text: rule.thenText },
  ];

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-60 dark:opacity-40"
          style={{
            background:
              "radial-gradient(40rem 22rem at 20% 10%, rgb(0 229 255 / 0.18), transparent 70%), radial-gradient(36rem 24rem at 85% 30%, rgb(0 122 255 / 0.16), transparent 70%)",
          }}
        />
        <div className="mx-auto flex max-w-6xl flex-col items-center px-5 pb-20 pt-20 text-center sm:pt-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-raised px-3 py-1 text-xs font-medium text-ink-soft">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-sky" />
            {t.hero.badge}
          </p>
          <Logo className="mt-10 h-16 sm:h-20" priority />
          <h1
            id="hero-title"
            className="mt-10 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl"
          >
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl">
            {t.hero.lead}
          </p>
          <p className="mt-3 text-sm text-ink-soft">{t.hero.stack}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={site.youtube}
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink shadow-sm transition-opacity hover:opacity-90"
            >
              {t.hero.follow}
            </a>
            <a
              href={site.github}
              className="rounded-full border border-line bg-surface-raised px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-soft"
            >
              {t.hero.github}
            </a>
          </div>
        </div>
      </section>

      {/* Why Hydro */}
      <section id="why" aria-labelledby="why-title" className="border-t border-line bg-surface-soft">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle id="why" title={t.why.title} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.why.items.map((item) => (
              <li key={item.title} className="rounded-2xl border border-line bg-surface-raised p-6">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Create */}
      <section id="create" aria-labelledby="create-title" className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionTitle id="create" title={t.create.title} lead={t.create.lead} />
            <ul className="mt-10 space-y-6">
              {t.create.items.map((item) => (
                <li key={item.title}>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-soft">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <figure className="rounded-2xl border border-line bg-surface-soft p-6 sm:p-8 lg:mt-14">
            <figcaption className="text-sm font-medium text-ink-soft">{rule.label}</figcaption>
            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-5 gap-y-4 text-lg">
              {ruleLines.map((line) => (
                <div key={line.word} className="contents">
                  <dt className="font-semibold text-accent">{line.word}</dt>
                  <dd className="rounded-lg border border-line bg-surface-raised px-3 py-1.5">{line.text}</dd>
                </div>
              ))}
            </dl>
          </figure>
        </div>
      </section>

      {/* Studio */}
      <section id="studio" aria-labelledby="studio-title" className="border-t border-line bg-surface-soft">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle id="studio" title={t.studio.title} lead={t.studio.lead} />
          <figure className="mt-12">
            <Image
              src={studioWindow}
              alt={t.studio.alt}
              sizes="(min-width: 1152px) 1112px, 100vw"
              className="w-full rounded-xl border border-line shadow-2xl shadow-black/10"
            />
            <figcaption className="mt-4 text-center text-sm text-ink-soft">{t.studio.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Built with Claude Code */}
      <section aria-labelledby="claude-title" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle id="claude" title={t.claude.title} lead={t.claude.text} />
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" aria-labelledby="roadmap-title" className="border-t border-line bg-surface-soft">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle id="roadmap" title={t.roadmap.title} lead={t.roadmap.lead} />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {[
              { title: t.roadmap.built, items: t.roadmap.builtItems, dot: "bg-emerald-500" },
              { title: t.roadmap.building, items: t.roadmap.buildingItems, dot: "bg-brand-sky" },
              { title: t.roadmap.planned, items: t.roadmap.plannedItems, dot: "bg-ink-soft" },
            ].map((column) => (
              <div key={column.title} className="rounded-2xl border border-line bg-surface-raised p-6">
                <h3 className="flex items-center gap-2 font-semibold">
                  <span aria-hidden="true" className={`h-2 w-2 rounded-full ${column.dot}`} />
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-3 text-ink-soft">
                  {column.items.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="border-t border-line">
        <div className="mx-auto max-w-3xl px-5 py-20">
          <SectionTitle id="faq" title={t.faq.title} />
          <div className="mt-10 divide-y divide-line border-y border-line">
            {t.faq.items.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  {item.q}
                  <span aria-hidden="true" className="text-ink-soft transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
