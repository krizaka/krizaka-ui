// The files that keep the addresses of before /en alive (lib/redirects.ts, scripts/write-redirects.mjs): a static host has no redirect
// rule, so each old address is a small HTML file. The browser follows them in tests/export/addresses.test.mjs.
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, test } from "node:test";

import { writeRedirects } from "../scripts/write-redirects.mjs";

const folders = [];
after(() => folders.forEach((folder) => rmSync(folder, { recursive: true, force: true })));

/** An export holding these files, once the redirects are written: `read(file)`, or undefined when there is none. */
function exported(files, retired = {}) {
  const out = mkdtempSync(path.join(tmpdir(), "site-out-"));
  folders.push(out);
  for (const [file, content] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(out, file)), { recursive: true });
    writeFileSync(path.join(out, file), content);
  }
  writeRedirects(out, retired);
  return (file) => (existsSync(path.join(out, file)) ? readFileSync(path.join(out, file), "utf8") : undefined);
}

const HOME = { "en/index.html": "home", "fr/index.html": "accueil" };

/** The page leads there three ways: the canonical, the refresh, a link a reader can press. */
function assertLeadsTo(html, to) {
  assert.ok(html, `a file leads to ${to}`);
  assert.ok(html.includes(`<link rel="canonical" href="https://ui.krizaka.com${to}">`), html);
  assert.ok(html.includes(`<meta http-equiv="refresh" content="0; url=${to}">`), html);
  assert.ok(html.includes(`<a href="${to}">`), html);
}

test("every English page gets a file at its old address", () => {
  const read = exported({ ...HOME, "en/components/button/index.html": "Button", "en/installation/index.html": "Install", "en/search.json": "{}", "en/installation/index.txt": "rsc" });
  assertLeadsTo(read("components/button/index.html"), "/en/components/button/");
  assertLeadsTo(read("installation/index.html"), "/en/installation/");
  // The query and the anchor of the reader's address follow, before the first paint.
  assert.match(read("components/button/index.html"), /<head>[^]*<script>location\.replace\("\/en\/components\/button\/" \+ location\.search \+ location\.hash\)<\/script>[^]*<\/head>/);
  assert.equal(read("search.json"), undefined, "only pages are redirected");
  assert.equal(read("installation/index.txt"), undefined);
});

test("the root is a door: it reads the browser's language, and holds a link to each without script", () => {
  const door = exported(HOME)("index.html");
  assert.match(door, /navigator\.languages/);
  assert.match(door, /<noscript><meta http-equiv="refresh" content="0; url=\/en\/"><\/noscript>/);
  for (const language of ["en", "fr"]) assert.match(door, new RegExp(`<a href="/${language}/" lang="${language}">`));
});

test("a redirect holds the title, the description and the share card of its page, and nothing else of its head", () => {
  const head = (title) => `<html><head><title>${title}</title><meta name="description" content="What ${title} is"/><link rel="stylesheet" href="/a.css"/><meta property="og:image" content="https://ui.krizaka.com/og.png"/><meta name="twitter:card" content="summary_large_image"/><meta name="robots" content="index"/></head><body><title>an icon</title></body></html>`;
  const read = exported({ "en/index.html": head("Home"), "fr/index.html": head("Accueil"), "en/components/button/index.html": head("Button") }, { "/old": "/" });
  for (const [file, title] of [["index.html", "Home"], ["components/button/index.html", "Button"], ["en/old/index.html", "Home"], ["fr/old/index.html", "Accueil"]]) {
    const html = read(file);
    assert.ok(html.includes(`<title>${title}</title><meta name="description" content="What ${title} is"/><meta property="og:image" content="https://ui.krizaka.com/og.png"/><meta name="twitter:card" content="summary_large_image"/>`), html);
    assert.equal(html.split("<title>").length, 2, "one title");
    assert.doesNotMatch(html, /stylesheet|robots/);
  }
});

test("a real file is never overwritten", () => {
  const read = exported({ ...HOME, "en/mobile/index.html": "Mobile", "mobile/index.html": "written by Next", "index.html": "written by Next" });
  assert.equal(read("mobile/index.html"), "written by Next");
  assert.equal(read("index.html"), "written by Next");
});

test("a retired page leads to its replacement in both languages", () => {
  const read = exported({ ...HOME, "en/components/index.html": "catalogue", "fr/components/index.html": "catalogue" }, { "/templates/act": "/components" });
  assertLeadsTo(read("templates/act/index.html"), "/en/components/");
  assertLeadsTo(read("en/templates/act/index.html"), "/en/components/");
  assertLeadsTo(read("fr/templates/act/index.html"), "/fr/components/");
});

test("a retired page may lead to a home", () => {
  assertLeadsTo(exported(HOME, { "/old": "/" })("fr/old/index.html"), "/fr/");
});

test("the feed is also at its old address", () => {
  const feed = "<?xml version=\"1.0\"?><rss>é</rss>";
  assert.equal(exported({ ...HOME, "en/changelog/feed.xml": feed })("changelog/feed.xml"), feed);
});

test("an export without its English pages is refused: it would leave every old address dead", () => {
  assert.throws(() => exported({ "index.html": "home" }), /en\/index\.html/);
});
