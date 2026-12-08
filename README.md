# Hydro Web

The official website of [Hydro Engine](https://github.com/dgadacha/hydro), by Deedoo Labs: **hydroengine.dev**.

Making games should be simple.

## What is here

| Folder | What it is | Address |
| --- | --- | --- |
| `apps/website` | The landing page, in English and French | hydroengine.dev |

Hydro Store and the other sites come later, each as its own app in `apps/`. The manual stays in the engine repository, written next to the code it describes.

## Work on it

Needs Node 22.18 or later and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000, then /en or /fr
```

Checks, as the CI runs them:

```bash
pnpm check      # texts: same keys in both languages, French typography, glossary words
pnpm test       # language choice and the checks themselves
pnpm lint
pnpm build
```

Before going live, `pnpm --filter website check:release` must find no text still marked TO COMPLETE.

## How the site works

- Every page lives under `/en` or `/fr`. A visit to `/` goes to the language chosen before, else the browser's, else English (`proxy.ts`).
- The texts are in `apps/website/messages/en.json` and `fr.json`. A text missing in one language fails the check.
- The English texts never use a name that the Hydro glossary replaced (`docs/plain-words/glossary.json` in the engine repository).
- Appearance: Auto, Light or Dark, kept in the browser only. No analytics, no form; one cookie keeps the language.
- Only the production deployment is indexed: previews answer `noindex`.

## License

The code of this site is under the MIT License. The Hydro name and logo belong to Deedoo Labs and are not covered by it.
