/** A page of plain text: legal notice, privacy. */
export function TextPage({
  title,
  sections,
}: {
  title: string;
  sections: { title: string; lines: string[] }[];
}) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-20">
      <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
      {sections.map((section) => (
        <section key={section.title} className="mt-10">
          <h2 className="text-xl font-semibold">{section.title}</h2>
          {section.lines.map((line) => (
            <p key={line} className="mt-3 leading-relaxed text-ink-soft">
              {line}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}
