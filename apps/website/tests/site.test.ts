import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { chooseLocale, switchLocalePath } from "../lib/i18n.ts";
import {
  brandProblems,
  frenchTypographyProblems,
  glossaryProblems,
  releaseProblems,
  shapeProblems,
  wordIn,
} from "../scripts/check-messages.ts";

test("the first language: the cookie, then the browser by weight, then English", () => {
  assert.equal(chooseLocale(null, undefined), "en");
  assert.equal(chooseLocale("fr-FR,fr;q=0.9,en;q=0.8", undefined), "fr");
  assert.equal(chooseLocale("de-DE,de;q=0.9,fr;q=0.7,en;q=0.5", undefined), "fr");
  assert.equal(chooseLocale("en;q=0.5,fr;q=0.8", undefined), "fr");
  assert.equal(chooseLocale("de,es", undefined), "en");
  assert.equal(chooseLocale("fr;q=0", undefined), "en");
  assert.equal(chooseLocale("fr-FR", "en"), "en");
  assert.equal(chooseLocale("en", "fr"), "fr");
  assert.equal(chooseLocale("fr", "de"), "fr");
});

test("the other language keeps the page", () => {
  assert.equal(switchLocalePath("/en", "fr"), "/fr");
  assert.equal(switchLocalePath("/fr/legal", "en"), "/en/legal");
  assert.equal(switchLocalePath("/", "fr"), "/fr");
  assert.equal(switchLocalePath("/privacy", "fr"), "/fr/privacy");
});

test("a text missing in one language is found", () => {
  assert.deepEqual(shapeProblems({ a: "x", b: ["1", "2"] }, { a: "x", b: ["1", "2"] }), []);
  assert.match(shapeProblems({ a: "x", b: "y" }, { a: "x" }).join(), /b: missing in French/);
  assert.match(shapeProblems({ a: "x" }, { a: "x", c: "z" }).join(), /c: missing in English/);
  assert.match(shapeProblems({ a: ["1", "2"] }, { a: ["1"] }).join(), /2 items in English, 1 in French/);
  assert.match(shapeProblems({ a: "x" }, { a: " " }).join(), /empty in French/);
});

test("French typography asks for non-breaking spaces", () => {
  assert.deepEqual(frenchTypographyProblems({ a: "Combien ? « Player »" }), []);
  assert.equal(frenchTypographyProblems({ a: "Combien ?" }).length, 1);
  assert.equal(frenchTypographyProblems({ a: "Combien?" }).length, 1);
  assert.equal(frenchTypographyProblems({ a: "« Player »" }).length, 1);
});

test("a name the glossary replaced is refused, as a whole word with its case", () => {
  const glossary = { terms: [{ en: "Reusable Object", replaces: ["Prefab", "prefab"] }] };
  assert.equal(glossaryProblems({ a: "Make a Prefab" }, glossary).length, 1);
  assert.equal(glossaryProblems({ a: "prefabs and more" }, glossary).length, 0);
  assert.ok(wordIn("Layer", "the Layer field"));
  assert.ok(!wordIn("Layer", "Multilayered"));
});

test("no text names Deedoo Labs, not even the legal notice", () => {
  assert.equal(brandProblems({ en: { legal: { a: "Hydro, publisher." } } }).length, 0);
  assert.equal(brandProblems({ en: { legal: { a: "Deedoo Labs, publisher." } } }).length, 1);
  assert.equal(brandProblems({ en: { footer: { by: "Hydro Engine by Deedoo Labs" } } }).length, 1);
});

test("a legal text still to complete blocks a release only", () => {
  assert.equal(releaseProblems({ en: { a: "Address: TO COMPLETE." } }).length, 1);
  assert.equal(releaseProblems({ fr: { a: "Adresse : À COMPLÉTER." } }).length, 1);
  assert.equal(releaseProblems({ en: { a: "Done." } }).length, 0);
});

test("the site's own texts pass the checks that need no glossary", () => {
  const en = JSON.parse(readFileSync(new URL("../messages/en.json", import.meta.url), "utf8"));
  const fr = JSON.parse(readFileSync(new URL("../messages/fr.json", import.meta.url), "utf8"));
  assert.deepEqual(shapeProblems(en, fr), []);
  assert.deepEqual(frenchTypographyProblems(fr), []);
  assert.deepEqual(brandProblems({ en, fr }), []);
});
