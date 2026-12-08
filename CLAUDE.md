# Hydro Web — standing rules

The official identity of Hydro (developer, publisher, links, tagline, colors) is held by
`CLAUDE.md` in the engine repository (github.com/dgadacha/hydro). This site follows it.

## Plain words, in English and French

- Every page exists in both languages, with the same content. A text missing in one
  language fails `pnpm check`.
- Words for people who have never coded. The names of Hydro come from the engine's
  glossary (`docs/plain-words/glossary.json`): a name it replaced is never shown.
- French typography: a non-breaking space before : ; ? ! and inside « ».

## Hydro, the one brand

Hydro is the developer, the publisher and the copyright holder (© 2026 Hydro). The site
never names Deedoo Labs, the former name, and `pnpm check` fails if a text does. The legal
notice also names, as the law asks, the real person or company that publishes the site.

## Say only what is true

- No invented numbers, users, reviews, downloads or features. A feature is listed as
  built only once it is in the engine; goals stay under In progress or Planned.
- No release date, no Windows support and no Download button without a public,
  checked version.
- Never suggest an affiliation with Apple or Anthropic.

## Never without the owner's explicit approval

Deploying to production, changing DNS, creating accounts or projects, spending money,
adding analytics, forms or any collection of personal data.

## The engine first

The site never changes the engine runtime. Site work never runs at the same time as a
local check of the engine.
