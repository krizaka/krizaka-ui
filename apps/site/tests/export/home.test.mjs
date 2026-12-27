// The home of ui.krizaka.com, on its export: the validated boards `accueil-*` and `premier-ecran-*` (krizaka-internal#8113).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { axeFindings, BASE, visit } from "./export.mjs";

const json = (file) => JSON.parse(readFileSync(new URL(`../../${file}`, import.meta.url), "utf8"));
const LOCALES = ["en", "fr"];
const words = Object.fromEntries(LOCALES.map((locale) => [locale, json(`messages/${locale}.json`).home]));
/** The four examples: the component's name and its source in the library, tracked in the repository (the registry's JSON is built from it, and the
    browser job of CI builds nothing). */
const source = (file) => readFileSync(new URL(`../../node_modules/@krizaka/ui/registry/examples/${file}.tsx`, import.meta.url), "utf8").trimEnd();
const registry = [["Button", "button/save-flow"], ["Tabs", "tabs/underline"], ["Code block", "code-block/annotated"], ["Alert", "alert/info"]].map(([title, file]) => ({ title, code: source(file) }));
const DESKTOP = { viewport: { width: 1440, height: 900 } };

/** Runs `check` on the home of a language, opened by a fresh visitor. */
async function onHome(locale, options, check) {
  const page = await visit(options);
  await page.goto(`${BASE}/${locale}/`, { waitUntil: "load" });
  await check(page);
  await page.context().close();
}

test("the sections come in the order of the boards", async () => {
  for (const locale of LOCALES) {
    const w = words[locale];
    // Without script: the page is whole as it is built.
    await onHome(locale, { ...DESKTOP, javaScriptEnabled: false }, async (page) => {
      const titles = await page.locator("main > header h1, main > section h2").allInnerTexts();
      assert.deepEqual(titles.map((title) => title.replace(/\s+/g, " ").trim()), [w.hero.title.join(" "), w.showcase.title, w.install.title, w.packages.title, w.rules.title, w.limits.title, w.closing.title], locale);
      assert.equal(await page.locator("main > *").count(), 7);
      const versions = await page.locator('[aria-labelledby="packages"] dt, [aria-labelledby="packages"] dd span').allInnerTexts();
      for (const [at, id] of Object.keys(w.packages.rows).entries()) {
        const { name, version } = json(`../../packages/${id}/package.json`);
        assert.deepEqual(versions.slice(2 * at, 2 * at + 2), [name, w.packages.version.replace("{version}", version)], locale);
      }
      assert.equal(await page.locator('[aria-labelledby="rules"] li').count(), 4);
      assert.equal(await page.locator('[aria-labelledby="limits"] li').count(), 3);
      assert.equal(await page.locator("#shown ~ * .theme-light button, #shown ~ * .theme-dark button").count(), 2, "the first example is in the HTML, in both boxes");
    });
  }
});

test("the first screen holds the promise, the state and the button", async () => {
  for (const locale of LOCALES) {
    const w = words[locale].hero;
    for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
      await onHome(locale, { viewport }, async (page) => {
        const hero = page.locator("main > header");
        const action = hero.getByRole("link", { name: w.action });
        for (const [what, block] of [["the title", hero.locator("h1")], ["the lead", hero.getByText(w.lead)], ["the state", hero.locator("[data-state-of-the-library]")], ["the button", action]]) {
          const box = await block.boundingBox();
          assert.ok(box.y >= 0 && box.y + box.height <= viewport.height, `${locale} ${viewport.width}: ${what} ends at ${Math.round(box.y + box.height)}`);
        }
        const filled = await page.locator("main > header a, main > header button").evaluateAll((all) => all.filter((el) => !["rgba(0, 0, 0, 0)", "transparent"].includes(getComputedStyle(el).backgroundColor)).length);
        assert.equal(filled, 1, "one filled button");
        assert.equal(await action.evaluate((a) => a.pathname), `/${locale}/installation/`);
      });
    }
  }
});

/** The two boxes and the code of the example shown. */
async function shownNow(page) {
  const figure = page.locator("main figure[aria-label]").first();
  const grounds = await figure.locator(".theme-light, .theme-dark").evaluateAll((boxes) => boxes.map((box) => getComputedStyle(box).backgroundColor));
  const drawn = await figure.locator(".theme-light, .theme-dark").evaluateAll((boxes) => boxes.map((box) => box.lastElementChild.getBoundingClientRect().height > 0 && box.lastElementChild.innerText.trim().length > 0));
  return { grounds, drawn, code: (await figure.locator("pre").last().innerText()).trimEnd() };
}
const codeOnly = (text) => text.replace(/\s+/g, " ").trim();

test("each component shows in both themes with its code", async () => {
  const seen = new Set();
  for (const [locale, colorScheme] of [["fr", "light"], ["en", "dark"]]) {
    await onHome(locale, { ...DESKTOP, colorScheme }, async (page) => {
      const tabs = page.getByRole("tablist", { name: words[locale].showcase.label });
      for (const [at, { title, code }] of registry.entries()) {
        // By the mouse, then by the arrow key, down beside the specimen.
        if (at === 2) {await page.keyboard.press("ArrowDown");} else {await tabs.getByRole("tab", { name: title, exact: true }).click();}
        await tabs.getByRole("tab", { name: title, exact: true, selected: true }).waitFor({ timeout: 5000 });
        const shown = await shownNow(page);
        assert.deepEqual(shown.drawn, [true, true], `${locale}: ${title} is drawn twice`);
        assert.equal(codeOnly(shown.code), codeOnly(code), `${locale}: ${title}, the registry's code`);
        seen.add(shown.grounds.join(" "));
      }
    });
  }
  assert.equal(seen.size, 1, `the boxes have their own themes, whatever the page's: ${[...seen]}`);
  const [light, dark] = [...seen][0].match(/\(([^)]+)\)/g).map((colour) => Number.parseInt(colour.slice(1), 10));
  assert.ok(light > 200 && dark < 60, `a light box, then a dark one: ${[...seen]}`);
});

test("the code copied is the code shown", async () => {
  await onHome("fr", { ...DESKTOP, permissions: ["clipboard-read", "clipboard-write"] }, async (page) => {
    for (const { title, code } of registry) {
      await page.getByRole("tab", { name: title, exact: true }).first().click();
      await page.locator("main figure[aria-label]").first().getByRole("button", { name: words.fr.showcase.copy }).last().click();
      await page.waitForFunction(async (wanted) => (await navigator.clipboard.readText()).trimEnd() === wanted, code, { timeout: 5000 }).catch(async () => assert.fail(`${title}: the clipboard holds ${await page.evaluate(() => navigator.clipboard.readText())}`));
    }
  });
});

test("nothing moves when the page wakes up", async () => {
  for (const locale of LOCALES) {
    for (const width of [390, 1440]) {
      const page = await visit({ viewport: { width, height: 900 } });
      await page.addInitScript(() => {
        globalThis.shifts = [];
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {globalThis.shifts.push({ value: entry.value, nodes: entry.sources.map((source) => source.node?.nodeName + "." + (source.node?.className ?? "")) });}
        }).observe({ type: "layout-shift", buffered: true });
      });
      await page.goto(`${BASE}/${locale}/`, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.getByRole("tab", { selected: true }).first().waitFor();
      await page.waitForTimeout(500);
      assert.deepEqual(await page.evaluate(() => globalThis.shifts), [], `${locale} ${width}`);
      assert.ok(await page.evaluate(() => document.querySelector(document.head.querySelector('link[rel="expect"][blocking="render"]').getAttribute("href")).matches(".kz-site-bar-wrap")), "the first paint waits for the bar");
      await page.context().close();
    }
  }
});

test("the home passes axe and never scrolls sideways", async () => {
  for (const locale of LOCALES) {
    for (const colorScheme of ["light", "dark"]) {
      for (const width of [360, 768, 1440]) {
        await onHome(locale, { viewport: { width, height: 900 }, colorScheme, reducedMotion: "reduce" }, async (page) => {
          const where = `${locale} ${colorScheme} ${width}`;
          assert.deepEqual(await axeFindings(page), [], where);
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), `${where} scrolls sideways`);
        });
      }
    }
  }
});
