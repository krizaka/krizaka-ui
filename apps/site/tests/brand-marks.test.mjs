// The brand page (/docs/ui/brand-marks, components/docs/BrandMarksDoc.tsx): the six marks of the 2026-12 family
// (krizaka-internal#7459), each drawn by ProductLogo and named, with its role, in both catalogues.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { BRAND_MARKS } from "../lib/brand-marks.ts";

const catalogue = (locale) => JSON.parse(readFileSync(new URL(`../messages/${locale}.json`, import.meta.url), "utf8")).docs.ia.brand;

test("the marks page shows the six marks of the family, in the order of the founder's sheet", () => {
  assert.deepEqual(BRAND_MARKS, ["krizaka", "kridoc", "agents", "sovkora", "verikora", "folioviv"]);
});

test("each mark has its name and its role in English and French; the page counts six", () => {
  for (const locale of ["en", "fr"]) {
    const x = catalogue(locale);
    for (const id of BRAND_MARKS) {
      assert.ok(x.names[id]?.trim(), `${locale}: names.${id}`);
      assert.ok(x[id]?.trim(), `${locale}: ${id}`);
    }
  }
  assert.equal(catalogue("en").names.agents, "Krizaka Agents");
  assert.match(catalogue("en").intro, /^The six marks/);
  assert.match(catalogue("fr").intro, /^Les six marques/);
});

const pageDescription = (locale) =>
  JSON.parse(readFileSync(new URL(`../messages/${locale}.json`, import.meta.url), "utf8")).docs.pages.ui["brand-marks"].description;

test("the page's lead counts six marks, drawn still (no motion on the page)", () => {
  assert.match(pageDescription("en"), /^The six marks/);
  assert.match(pageDescription("fr"), /^Les six marques/);
  for (const locale of ["en", "fr"]) {
    assert.doesNotMatch(pageDescription(locale), /animated|animées/);
  }
});
