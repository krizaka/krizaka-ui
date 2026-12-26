// The addresses of ui.krizaka.com, on its export: /en and /fr are the pages, and every address published before them still leads there.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { locsOfSitemap, pathsOfSitemap } from "../../scripts/docs-crawl-pages.mjs";
import { addressOnce, BASE, isServed, readExport, visit } from "./export.mjs";

const SITE = "https://ui.krizaka.com";
const REFRESH = /<meta http-equiv="refresh" content="0; url=([^"]+)">/;

test("the root opens the reader's language", async () => {
  for (const [locale, home] of [["fr-CA", "/fr/"], ["fr", "/fr/"], ["en-CA", "/en/"], ["de-DE", "/en/"]]) {
    const page = await visit({ locale });
    await page.goto(`${BASE}/`);
    assert.equal(await addressOnce(page, home), home, locale);
    await page.context().close();
  }
});

test("the root opens English, and offers both, without script", async () => {
  const links = [...readExport("index.html").matchAll(/<a href="([^"]+)" lang="([^"]+)">/g)].map(([, href, language]) => [language, href]);
  assert.deepEqual(links, [["en", "/en/"], ["fr", "/fr/"]]);
  const page = await visit({ locale: "fr-CA", javaScriptEnabled: false });
  await page.goto(`${BASE}/`);
  assert.equal(await addressOnce(page, "/en/"), "/en/");
  await page.context().close();
});

test("an old address keeps its query and its anchor", async () => {
  const page = await visit();
  await page.goto(`${BASE}/components/button/?a=1#props`);
  assert.equal(await addressOnce(page, "/en/components/button/"), "/en/components/button/?a=1#props");
  await page.context().close();
});

test("every address of the old sitemap has its answer", async () => {
  const old = readFileSync(new URL("old-sitemap.txt", import.meta.url), "utf8").trim().split("\n");
  assert.equal(old.length, 560);
  const pages = new Set(pathsOfSitemap(readExport("sitemap.xml")));
  for (const path of old) {
    const response = await fetch(BASE + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    // `/` holds its refresh for a reader without script; its script is tested above.
    const target = REFRESH.exec(html)?.[1] ?? path;
    assert.ok(pages.has(target), `${path} leads to ${target}, which is no page of the sitemap`);
    assert.ok(isServed(target), `${path} leads to ${target}, which is not in the export`);
    assert.doesNotMatch(readExport(`.${target}index.html`), REFRESH, `${path} leads to another redirect`);
  }
});

/** Each `<url>` of the sitemap: its address and its twins by language. */
const sitemapEntries = (xml) =>
  xml.split("<url>").slice(1).map((entry) => ({
    loc: locsOfSitemap(entry)[0],
    twins: Object.fromEntries([...entry.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map(([, language, href]) => [language, href])),
  }));

test("the sitemap lists the pages, not the redirects", () => {
  const entries = sitemapEntries(readExport("sitemap.xml"));
  assert.ok(entries.length > 500, `${entries.length} addresses`);
  for (const { loc, twins } of entries) {
    const [, language, path] = /^https:\/\/ui\.krizaka\.com\/(en|fr)(\/.*)$/.exec(loc) ?? assert.fail(`${loc} has no language`);
    assert.deepEqual(twins, { en: `${SITE}/en${path}`, "fr-CA": `${SITE}/fr${path}`, "x-default": `${SITE}/en${path}` }, loc);
    const html = readExport(`${language}${path}index.html`);
    assert.doesNotMatch(html, REFRESH, `${loc} is a redirect`);
    assert.ok(html.includes(`<link rel="canonical" href="${loc}"`), `${loc} is its own canonical`);
  }
});

test("the language switch keeps the page", async () => {
  const page = await visit({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${BASE}/en/components/button/`);
  const bar = page.locator(".kz-site-bar");
  for (const [name, path, lang] of [[/français/i, "/fr/components/button/", "fr"], [/english/i, "/en/components/button/", "en"]]) {
    await bar.getByRole("button", { name: /^lang/i }).click();
    await bar.getByRole("link", { name }).click();
    assert.equal(await addressOnce(page, path), path);
    assert.equal(await page.locator("html").getAttribute("lang"), lang);
  }
  await page.context().close();
});

test("a missing address shows the site's 404", async () => {
  const page = await visit();
  const response = await page.goto(`${BASE}/en/nowhere/`);
  assert.equal(response.status(), 404);
  assert.match(await page.locator("body").innerText(), /404/);
  assert.equal(await response.text(), readExport("404.html"));
  assert.equal(await page.locator("main:visible a").getAttribute("href"), "/en/components/", "and a way back");
  await page.context().close();
});

test("the feed's entries keep the names their subscribers already hold", () => {
  const feed = readExport("changelog/feed.xml");
  const guids = [...feed.matchAll(/<guid isPermaLink="true">([^<]+)<\/guid>/g)].map(([, guid]) => guid);
  assert.equal(guids.length, feed.split("<item>").length - 1);
  assert.deepEqual(guids.filter((guid) => !guid.startsWith(`${SITE}/changelog/#`)), []);
});

test("an old address is shared with the card of its page", () => {
  const cardOf = (file) => [...readExport(file).matchAll(/<title>[^<]*<\/title>|<meta (?:name="(?:description|twitter:[^"]+)"|property="og:[^"]+") content="[^"]*"/g)].map(([tag]) => tag);
  for (const path of ["", "components/button/", "installation/"]) {
    const card = cardOf(`${path}index.html`);
    assert.ok(card.some((tag) => tag.includes('"og:image"')), `/${path} has a picture`);
    assert.deepEqual(card, cardOf(`en/${path}index.html`), `/${path}`);
  }
});

test("no address repeats its language", () => {
  for (const file of ["sitemap.xml", "llms.txt", "en/search.json", "fr/search.json"]) assert.doesNotMatch(readExport(file), /\/(?:en|fr)\/(?:en|fr)(?:\/|\b)/, file);
  // llms.txt names the pages, never an old address.
  for (const [, path] of readExport("llms.txt").matchAll(/https:\/\/ui\.krizaka\.com(\/[^)\s]*)/g)) assert.match(path, /^\/(?:en|fr)\//, path);
});
