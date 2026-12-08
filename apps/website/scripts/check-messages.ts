// Checks the texts of the site in both languages, and fails with the problems it finds:
//
// - en.json and fr.json have the same keys, lists of the same length, and no empty text;
// - French typography: a non-breaking space before : ; ? ! and inside « »;
// - no English text uses a name the Hydro glossary replaced (Component, Prefab,
//   Transform…), matched as a whole word with its case, as in the engine
//   (docs/plain-words/glossary.json, ADR 0045);
// - Hydro is the one brand: no text names Deedoo Labs, its former name;
// - with --release: no text still says TO COMPLETE or À COMPLÉTER.
//
// The glossary is read from GLOSSARY (a path or a URL), else from the engine
// repository on GitHub.
//
//     node scripts/check-messages.ts [--release]

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const GLOSSARY_URL = "https://raw.githubusercontent.com/dgadacha/hydro/main/docs/plain-words/glossary.json";

export function shapeProblems(en: Json, fr: Json, path = ""): string[] {
  const where = path || "(root)";
  if (typeof en === "string" || typeof fr === "string") {
    if (typeof en !== typeof fr) return [`${where}: a text in one language, not in the other`];
    const problems = [];
    if (!(en as string).trim()) problems.push(`${where}: empty in English`);
    if (!(fr as string).trim()) problems.push(`${where}: empty in French`);
    return problems;
  }
  if (Array.isArray(en) || Array.isArray(fr)) {
    if (!Array.isArray(en) || !Array.isArray(fr)) return [`${where}: a list in one language only`];
    if (en.length !== fr.length) return [`${where}: ${en.length} items in English, ${fr.length} in French`];
    return en.flatMap((item, index) => shapeProblems(item, fr[index], `${path}[${index}]`));
  }
  if (en && fr && typeof en === "object" && typeof fr === "object") {
    const problems: string[] = [];
    for (const key of Object.keys(en)) {
      if (!(key in fr)) problems.push(`${path}${path ? "." : ""}${key}: missing in French`);
      else problems.push(...shapeProblems(en[key], fr[key], `${path}${path ? "." : ""}${key}`));
    }
    for (const key of Object.keys(fr)) {
      if (!(key in en)) problems.push(`${path}${path ? "." : ""}${key}: missing in English`);
    }
    return problems;
  }
  return [`${where}: not a text, a list or a group`];
}

function texts(value: Json, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, index) => texts(item, `${path}[${index}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => texts(item, `${path}${path ? "." : ""}${key}`));
  }
  return [];
}

export function frenchTypographyProblems(fr: Json): string[] {
  const problems: string[] = [];
  for (const [path, text] of texts(fr)) {
    // A plain space before : ; ? ! or », or after «.
    if (/ [:;?!»]/.test(text) || /« /.test(text)) problems.push(`${path}: use a non-breaking space in “${text}”`);
    // No space at all before ; ? ! (a colon may follow a word in an address or a time).
    if (/[^\s  ][;?!»]/.test(text) && !/https?:/.test(text)) {
      problems.push(`${path}: a non-breaking space is missing in “${text}”`);
    }
  }
  return problems;
}

export function wordIn(term: string, text: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?<![\\p{L}\\p{N}_-])${escaped}(?![\\p{L}\\p{N}_-])`, "u").test(text);
}

export function glossaryProblems(en: Json, glossary: { terms: { en: string; replaces: string[] }[] }): string[] {
  const problems: string[] = [];
  for (const [path, text] of texts(en)) {
    for (const term of glossary.terms) {
      for (const old of term.replaces) {
        if (wordIn(old, text)) problems.push(`${path}: “${old}” is replaced by “${term.en}” in the glossary`);
      }
    }
  }
  return problems;
}

export function brandProblems(messages: Record<string, Json>): string[] {
  return Object.entries(messages).flatMap(([language, value]) =>
    texts(value)
      .filter(([, text]) => /deedoo/i.test(text))
      .map(([path]) => `${language} ${path}: names Deedoo Labs; Hydro is the one brand`),
  );
}

export function releaseProblems(messages: Record<string, Json>): string[] {
  return Object.entries(messages).flatMap(([language, value]) =>
    texts(value)
      .filter(([, text]) => /TO COMPLETE|À COMPLÉTER/.test(text))
      .map(([path]) => `${language} ${path}: still to complete before going live`),
  );
}

async function readGlossary(): Promise<{ terms: { en: string; replaces: string[] }[] }> {
  const source = process.env.GLOSSARY ?? GLOSSARY_URL;
  if (/^https?:/.test(source)) {
    const response = await fetch(source);
    if (!response.ok) throw new Error(`the glossary cannot be read from ${source}: ${response.status}`);
    return response.json();
  }
  return JSON.parse(readFileSync(source, "utf8"));
}

async function main() {
  const en = JSON.parse(readFileSync(here("../messages/en.json"), "utf8"));
  const fr = JSON.parse(readFileSync(here("../messages/fr.json"), "utf8"));
  const glossary = await readGlossary();
  const problems = [
    ...shapeProblems(en, fr),
    ...frenchTypographyProblems(fr),
    ...glossaryProblems(en, glossary),
    ...brandProblems({ en, fr }),
    ...(process.argv.includes("--release") ? releaseProblems({ en, fr }) : []),
  ];
  for (const problem of problems) console.error(problem);
  console.log(`texts: ${texts(en).length} in each language, glossary: ${glossary.terms.length} terms`);
  console.log(`${problems.length} problem(s)`);
  if (problems.length) process.exit(1);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await main();
}
