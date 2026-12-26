import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { test } from "node:test";

import { footerFor, org } from "@krizaka/org";

/* One footer, one contentinfo: the `SiteFooter` block of @krizaka/ui, fed by @krizaka/org (krizaka-internal#8112). The site has one
   file that assembles it, and types none of its words. */
const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const walk = (dir) =>
  readdirSync(new URL(`../${dir}/`, import.meta.url)).flatMap((name) => {
    const rel = `${dir}/${name}`;
    return statSync(new URL(`../${rel}`, import.meta.url)).isDirectory() ? walk(rel) : [rel];
  });
const VIEW = "app/components/SiteFooterView.tsx";
const sources = ["app", "lib"].flatMap(walk).filter((f) => /\.(tsx?|mjs)$/.test(f));

test("one file of the site assembles the footer, from the library's block and footerFor('ui')", () => {
  const named = sources.filter((f) => /Footer[^/]*\.(tsx?|mjs)$/.test(f));
  assert.deepEqual(named, [VIEW], "a footer is the library's block: one file gives it the org's words");
  const view = read(VIEW);
  assert.match(view, /import \{[^}]*\bSiteFooter\b[^}]*\} from "@krizaka\/ui\/site-footer"/);
  assert.match(view, /footerFor\("ui"\)/);
  assert.deepEqual(sources.filter((f) => f.endsWith(".tsx") && /<footer\b/.test(read(f))), [], "no <footer> of the site's own");
  assert.deepEqual(sources.filter((f) => /<(?:SiteFooter|FamilyFooter)\b/.test(read(f))), [VIEW]);
});

test("each kind of page ends with the footer, once", () => {
  for (const shell of ["app/components/docs/DocsShell.tsx", "app/components/WorkspaceShell.tsx", "app/components/PageShell.tsx", "app/global-not-found.tsx"]) assert.equal(read(shell).match(/<SiteFooterView\b/g)?.length, 1, shell);
});

test("the footer's content is the org's: no family name, link, account or legal line typed in the site", () => {
  const frame = [VIEW, "app/components/FamilyStrip.tsx", "app/components/SiteDocument.tsx", "app/components/SiteRoot.tsx"].map(read).join("\n");
  const code = frame.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const { name, url } of org.family.filter(({ id }) => id !== "ui")) {
    assert.ok(!new RegExp(`["'>\\s]${name}["'<]`).test(code), `${name} is typed`);
    assert.ok(!code.includes(new URL(url).host), `${url} is typed`);
  }
  for (const { id, url } of org.links.social) assert.ok(!code.includes(new URL(url).host.replace("www.", "")), `the ${id} account is typed`);
  assert.doesNotMatch(code, /Fait à Montréal|Made in Montréal|Technologies Krizaka|Montréal|Apache|\bNEQ\b|github\.com/i);
  assert.ok(!code.includes(org.company.neq));
});

test("the org selects what ui shows: the family, the source, the licence, the legal links, the accounts, the version", () => {
  const f = footerFor("ui");
  assert.ok(f.groups.length > 0);
  assert.match(f.source ?? "", /^https:\/\/github\.com\/krizaka\/krizaka-ui/);
  assert.ok(f.license);
  assert.deepEqual(f.legal.map((l) => l.id), ["privacy", "terms"]);
  assert.match(f.social.find((x) => x.id === "instagram")?.url ?? "", /^https:\/\/www\.instagram\.com\/krizakahq\/?$/);
  assert.equal(f.version, true);
  assert.deepEqual(f.social.map((x) => x.id).sort(), ["facebook", "instagram", "linkedin", "youtube"], "the four accounts, Facebook included");
});
