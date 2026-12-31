// The frame every page of ui.krizaka.com wears, on its export: the bar, the search, the footer, the theme and the 404 of the validated
// boards (krizaka-internal#8112).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { org } from "@krizaka/org";

import { SHOWN_COMPONENTS } from "../../lib/shown-components.ts";
import { addressOnce, axeFindings, BASE, visit } from "./export.mjs";

const DESKTOP = { viewport: { width: 1280, height: 900 } };
const PHONE = { viewport: { width: 360, height: 780 } };
const WORDS = {
  en: { path: "/en/installation/", links: ["Get started", "Foundations", "Components", "Tooling"], search: "Search the documentation", repo: "Krizaka UI on GitHub", theme: "Change the theme", language: "Language: English", open: "Open the menu", skip: "Skip to the content", blog: "Blog", own: ["Source code", "Apache-2.0 licence", "Release notes"], missing: "This page does not exist.", back: "See the components" },
  fr: { path: "/fr/installation/", links: ["Démarrer", "Fondations", "Composants", "Outillage"], search: "Rechercher dans la documentation", repo: "Krizaka UI sur GitHub", theme: "Changer le thème", language: "Langue: Français", open: "Ouvrir le menu", skip: "Aller au contenu", blog: "Blogue", own: ["Code source", "Licence Apache-2.0", "Notes de version"], missing: "Cette page n’existe pas.", back: "Voir les composants" },
};
const LOCALES = Object.keys(WORDS);
const LINK_PATHS = ["/installation/", "/foundations/tokens/", "/components/", "/packages/tailwind/"];
const LOST = { en: "/en/nowhere/", fr: "/fr/nulle-part/" };

/** Runs `check` on a page opened at `path` by a fresh visitor. */
async function onPage(path, options, check) {
  const page = await visit(options);
  await page.goto(BASE + path, { waitUntil: "load" });
  await check(page);
  await page.context().close();
}

/** The names and the paths of the links of a block, in order. */
const linksOf = (block) => block.getByRole("link").evaluateAll((links) => links.map((a) => [(a.getAttribute("aria-label") ?? a.textContent).trim(), a.origin === location.origin ? a.pathname : a.href]));

/** What the document says of its theme. */
const themeOf = (page) =>
  page.evaluate(() => {
    const root = document.documentElement;
    return { light: root.classList.contains("light"), dark: root.classList.contains("dark"), ground: getComputedStyle(root).getPropertyValue("--kz-surface-0").trim(), metas: [...document.querySelectorAll('meta[name="theme-color"]')].map((meta) => meta.content) };
  });

test("the theme follows the system with no flash", async () => {
  for (const path of ["/en/", "/fr/installation/", LOST.fr]) {
    for (const colorScheme of ["light", "dark"]) {
      const light = colorScheme === "light";
      // What the head's scripts leave, read as the body appears: before anything is painted, before any other script.
      const page = await visit({ ...DESKTOP, colorScheme });
      await page.addInitScript(() => {
        new MutationObserver((_, observer) => {
          if (!document.body) {return;}
          observer.disconnect();
          globalThis.atFirst = document.documentElement.className;
        }).observe(document, { childList: true, subtree: true });
      });
      await page.goto(BASE + path, { waitUntil: "load" });
      const classes = (await page.evaluate(() => globalThis.atFirst)).split(" ");
      assert.deepEqual([classes.includes("light"), classes.includes("dark")], [light, !light], `${path} on a ${colorScheme} system`);
      const theme = await themeOf(page);
      assert.deepEqual([theme.light, theme.dark], [light, !light], `${path}, once it runs`);
      assert.equal(theme.metas.length, 2, `${path}: one theme colour per system`);
      await page.context().close();
    }
  }
});

test("a chosen theme is kept", async () => {
  await onPage("/fr/installation/", { ...DESKTOP, colorScheme: "light" }, async (page) => {
    const bar = page.locator(".kz-site-bar");
    const isDark = () => page.waitForFunction(() => document.documentElement.classList.contains("dark") && !document.documentElement.classList.contains("light"), null, { timeout: 5000 });
    // The switch goes round dark, light and system: one press from the system's choice is dark.
    await bar.getByRole("button", { name: WORDS.fr.theme }).click();
    await isDark();
    const { ground, metas } = await themeOf(page);
    assert.deepEqual(metas, [ground, ground], "the browser's own bar takes the theme shown, whatever the system");
    await bar.getByRole("link", { name: "Fondations" }).click();
    assert.equal(await addressOnce(page, "/fr/foundations/tokens/"), "/fr/foundations/tokens/");
    await isDark();
    await page.reload();
    await isDark();
  });
});

test("the bar is the one of the boards", async () => {
  for (const locale of LOCALES) {
    const w = WORDS[locale];
    await onPage(w.path, DESKTOP, async (page) => {
      const bar = page.locator(".kz-site-bar");
      assert.deepEqual(await linksOf(bar), [[locale === "fr" ? "Krizaka UI, accueil" : "Krizaka UI, home", `/${locale}/`], ...w.links.map((name, i) => [name, `/${locale}${LINK_PATHS[i]}`]), [w.repo, "https://github.com/krizaka/krizaka-ui"]], locale);
      assert.deepEqual(await bar.getByRole("button").evaluateAll((all) => all.filter((b) => b.checkVisibility()).map((b) => b.getAttribute("aria-label"))), [w.search, w.theme, w.language], locale);
      assert.equal(await bar.locator('[aria-current="page"]').first().innerText(), w.links[0], "the section being read");
      assert.doesNotMatch(await bar.innerText(), /\d+\.\d+\.\d+|Templates|Modèles|Builder/, locale);
    });
  }
});

test("the phone menu holds the same links", async () => {
  for (const locale of LOCALES) {
    const w = WORDS[locale];
    await onPage(w.path, PHONE, async (page) => {
      const bar = page.locator(".kz-site-bar");
      const toggle = bar.getByRole("button", { name: w.open });
      await toggle.click();
      const menu = page.locator(`[id="${await bar.locator("button[aria-expanded=true]").getAttribute("aria-controls")}"]`);
      assert.deepEqual(await linksOf(menu), [...w.links.map((name, i) => [name, `/${locale}${LINK_PATHS[i]}`]), [w.repo, "https://github.com/krizaka/krizaka-ui"], ["Français", "/fr/installation/"], ["English", "/en/installation/"]], locale);
      assert.ok(await menu.getByRole("button", { name: w.theme }).isVisible(), `${locale}: the theme`);
      for (const link of await menu.getByRole("link").all()) {await link.click({ trial: true, timeout: 3000 }).catch(() => assert.fail(`${locale}: something is over a link of the menu`));}
      await page.keyboard.press("Escape");
      await menu.waitFor({ state: "detached", timeout: 5000 });
      assert.ok(await toggle.evaluate((button) => button === document.activeElement), "the focus is back on the menu's button");
    });
  }
});

test("the menu scrolls on a short window, and a tablet's bar keeps the repository", async () => {
  for (const locale of LOCALES) {
    const w = WORDS[locale];
    await onPage(w.path, { viewport: { width: 640, height: 360 } }, async (page) => {
      const bar = page.locator(".kz-site-bar");
      await bar.getByRole("button", { name: w.open }).click();
      const menu = page.locator(`[id="${await bar.locator("button[aria-expanded=true]").getAttribute("aria-controls")}"]`);
      const box = await menu.boundingBox();
      assert.ok(box.y + box.height <= 360, `${locale}: the menu ends at ${box.y + box.height} of 360 px`);
      const last = menu.getByRole("link").last();
      await last.scrollIntoViewIfNeeded();
      const reached = await last.boundingBox();
      assert.ok(reached.y + reached.height <= 360, `${locale}: its last link is reached`);
    });
    for (const width of [768, 1023]) {
      await onPage(w.path, { viewport: { width, height: 900 } }, async (page) => {
        const bar = page.locator(".kz-site-bar");
        assert.ok(await bar.getByRole("link", { name: w.repo }).isVisible(), `${locale} ${width}: the repository`);
        const outer = await bar.boundingBox();
        const ends = await bar.locator("a:visible, button:visible").evaluateAll((all) => all.map((el) => [el.getBoundingClientRect().left, el.getBoundingClientRect().right]).sort(([x], [y]) => x - y));
        assert.ok(ends.at(-1)[1] <= outer.x + outer.width, `${locale} ${width}: nothing leaves the bar`);
        assert.ok(ends.every(([left], i) => i === 0 || left >= ends[i - 1][1] - 0.5), `${locale} ${width}: nothing overlaps`);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${locale} ${width}: no sideways scroll`);
      });
    }
  }
});

test("the search finds a synonym and a token", async () => {
  for (const [locale, word, path, group] of [["fr", "bouton", "/components/button/", "Composants"], ["en", "--kz-surface-0", "/foundations/tokens/", "Guides"], ["fr", "--kz-surface-0", "/foundations/tokens/", "Guides"]]) {
    await onPage(WORDS[locale].path, DESKTOP, async (page) => {
      await page.keyboard.press("ControlOrMeta+k");
      const dialog = page.getByRole("dialog", { name: WORDS[locale].search });
      await dialog.getByRole("combobox").fill(word);
      await page.waitForFunction((wanted) => document.querySelector('[role=option][aria-selected=true]')?.getAttribute("data-value")?.endsWith(wanted), path.slice(0, -1), { timeout: 10000 }).catch(async () => assert.fail(`${locale} « ${word} » proposes ${JSON.stringify(await dialog.getByRole("option").allInnerTexts())}`));
      assert.equal(await dialog.getByRole("group").filter({ has: page.getByRole("option", { selected: true }) }).evaluate((el) => document.getElementById(el.getAttribute("aria-labelledby"))?.textContent), group, `${locale} « ${word} »`);
      await page.keyboard.press("Enter");
      assert.equal(await addressOnce(page, `/${locale}${path}`), `/${locale}${path}`);
      await dialog.waitFor({ state: "detached", timeout: 5000 }).catch(() => assert.fail("the palette stays open on the page it opened"));
    });
  }
});

test("the index is fetched on the first opening", async () => {
  await onPage("/fr/", DESKTOP, async (page) => {
    const asked = [];
    page.on("request", (request) => {
      const { pathname } = new URL(request.url());
      if (pathname.endsWith("search.json")) {asked.push(pathname);}
    });
    await page.reload({ waitUntil: "networkidle" });
    assert.deepEqual(asked, [], "a page that is only read");
    const answer = page.waitForResponse((response) => response.url().endsWith("/fr/search.json"));
    const open = page.locator(".kz-site-bar").getByRole("button", { name: WORDS.fr.search });
    await open.click();
    await answer;
    const dialog = page.getByRole("dialog", { name: WORDS.fr.search });
    // Empty, it proposes the two guides and the components this site shows.
    assert.equal(await dialog.getByRole("option").count(), 2 + SHOWN_COMPONENTS.length);
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "detached" });
    await open.click();
    await dialog.waitFor();
    assert.deepEqual(asked, ["/fr/search.json"], "once, in the reader's language");
  });
});

test("the footer is the one of the boards", async () => {
  const family = org.family.map(({ id, name, url }) => ({ id, name, url: new URL(url).href }));
  const named = (ids) => ids.map((id) => family.find((member) => member.id === id));
  for (const locale of LOCALES) {
    const w = WORDS[locale];
    await onPage(w.path, DESKTOP, async (page) => {
      const footer = page.getByRole("contentinfo");
      const lists = footer.locator("[data-family-strip] ul");
      assert.deepEqual(await linksOf(lists.nth(0)), named(["krizaka", "sovkora", "verikora", "folioviv", "kridoc", "agents"]).map(({ name, url }) => [name, url]), `${locale}: the six marks`);
      assert.equal(await lists.nth(0).locator("svg").count(), 6);
      const sites = named(["blog", "java", "ts", "rust"]).map(({ id, name, url }) => [id === "blog" ? w.blog : name, url]);
      assert.deepEqual(await linksOf(lists.nth(1)), sites, `${locale}: the blog and the libraries`);
      assert.equal(await lists.nth(1).locator('[aria-current="page"]').innerText(), "Krizaka UI");
      const text = await footer.innerText();
      for (const own of w.own) {assert.ok(text.includes(own), `${locale}: ${own}`);}
      assert.ok(text.includes(`v${JSON.parse(readFileSync(new URL("../../node_modules/@krizaka/ui/package.json", import.meta.url), "utf8")).version}`), `${locale}: the version`);
      assert.ok(text.includes(org.company.legalName) && text.includes(org.company.city), `${locale}: the legal line`);
      await page.setViewportSize({ width: 768, height: 900 });
      const line = await footer.locator("[data-family-strip]").boundingBox();
      assert.ok(line.x < 40 && line.x + line.width > 728, `${locale}: the hairline goes from edge to edge on a tablet`);
      assert.ok(!text.includes(org.company.neq), `${locale}: the company's number is on the pages that must hold it`);
      assert.doesNotMatch(text, /Lab\b/, locale);
      assert.deepEqual((await linksOf(footer)).filter(([, href]) => href.startsWith(`/${locale}/`)).map(([, href]) => href), [`/${locale}/changelog/`, `/${locale}/changelog/`], `${locale}: the notes and the version`);
      for (const link of await footer.getByRole("link").all()) {assert.ok((await link.boundingBox()).height >= 43.5, `${locale}: ${await link.innerText()} is a 44 px target`);}
    });
  }
});

test("the 404 speaks the reader's language", async () => {
  for (const [path, locale] of [[LOST.fr, "fr"], [LOST.en, "en"], ["/nowhere/", "en"], ["/frites/", "en"]]) {
    await onPage(path, DESKTOP, async (page) => {
      const w = WORDS[locale];
      assert.equal(await page.locator("html").getAttribute("lang"), locale, path);
      assert.deepEqual(await page.locator("h1:visible").allInnerTexts(), [w.missing], path);
      assert.equal(await page.getByRole("link", { name: w.back }).evaluate((a) => a.pathname), `/${locale}/components/`);
      assert.equal(await page.locator(".kz-site-bar:visible").count(), 1);
      assert.equal(await page.locator('link[rel="preload"][as="font"]').count(), 2, "the two faces, for a visit that starts here");
      assert.ok(await page.locator(".kz-site-bar:visible").getByRole("link", { name: w.links[0] }).isVisible());
      assert.ok((await page.getByRole("contentinfo").innerText()).includes(w.own[0]));
      // The palette of the language shown answers the keys, alone.
      await page.keyboard.press("ControlOrMeta+k");
      await page.getByRole("dialog", { name: w.search }).waitFor();
      assert.equal(await page.getByRole("dialog").count(), 1);
    });
  }
  await onPage(LOST.fr, { ...DESKTOP, javaScriptEnabled: false }, async (page) => {
    assert.deepEqual(await page.locator("h1:visible").allInnerTexts(), [WORDS.en.missing], "without script, English");
    assert.match(await page.locator('meta[name="robots"]').first().getAttribute("content"), /noindex/);
  });
});

/** Where the rows that stay on top of an element end: the bar, the documentation's row and the contents of the page, as they are drawn. */
const coveredTo = (el) => {
  const { left, right } = el.getBoundingClientRect();
  const over = (row) => row.checkVisibility() && row.getBoundingClientRect().left < right && row.getBoundingClientRect().right > left;
  return Math.max(0, ...[...document.querySelectorAll(".kz-site-bar, #nd-subnav, [data-toc-popover]")].filter(over).map((row) => row.getBoundingClientRect().bottom));
};

/** The focused element: its name, and whether the rows are over the whole of it. */
async function focusOf(page) {
  const active = await page.evaluateHandle(() => document.activeElement);
  const limit = await active.evaluate(coveredTo);
  return active.evaluate((el, end) => {
    if (el === document.body) {return null;}
    const box = el.getBoundingClientRect();
    const onTop = el.closest(".kz-site-bar, #nd-subnav, [data-toc-popover], [role=dialog]");
    return { name: (el.getAttribute("aria-label") ?? el.textContent).trim().slice(0, 60), behind: !onTop && box.height > 0 && box.bottom <= end };
  }, limit);
}

test("no focused stop is behind the bar", async () => {
  const pages = [["/en/installation/", WORDS.en.skip], ["/fr/installation/", WORDS.fr.skip], ["/en/components/button/", WORDS.en.skip], [LOST.fr, WORDS.fr.skip], ["/fr/builder/", "Modifier le bloc sélectionné"], ["/en/builder/", "Edit the selected block"]];
  for (const [path, first] of pages) {
    const editor = path.includes("builder"); // the editor's own stops are scripts/builder-check.mjs's
    for (const width of editor ? [1440] : [360, 768, 1280]) {
      await onPage(path, { viewport: { width, height: 600 }, reducedMotion: "reduce" }, async (page) => {
        await page.keyboard.press("Tab");
        assert.equal((await focusOf(page))?.name, first, `${path} ${width}: the first stop`);
        if (editor) {return;}
        const behind = new Set();
        const walk = async (key, presses) => {
          for (let i = 0; i < presses; i++) {
            await page.keyboard.press(key);
            const stop = await focusOf(page);
            if (!stop) {break;}
            if (stop.behind && stop.name !== first) {behind.add(stop.name);}
          }
        };
        await walk("Tab", 140);
        await walk("Shift+Tab", 140);
        assert.deepEqual([...behind], [], `${path} ${width}`);
      });
    }
  }
});

test("a title reached by its anchor is under the rows that stay", async () => {
  for (const width of [360, 768, 1280]) {
    await onPage("/fr/installation/", { viewport: { width, height: 800 }, reducedMotion: "reduce" }, async (page) => {
      const id = await page.locator("#nd-page h2[id]").nth(1).getAttribute("id");
      await page.goto(`${BASE}/fr/installation/#${id}`);
      await page.waitForFunction(() => scrollY > 200);
      const title = page.locator(`[id="${id}"]`);
      const { y: top } = await title.boundingBox();
      const limit = await title.evaluate(coveredTo);
      assert.ok(top >= limit, `${width}: the title is at ${top}, the rows end at ${limit}`);
      if (width === 360) {assert.ok(limit <= 100, `the rows take ${limit} px of a phone: the site's bar scrolls away with the page`);}
    });
  }
});

test("a mouse click leaves no outline, the keyboard draws one", async () => {
  const outlineOf = (link) => link.evaluate((a) => {
    const { outlineStyle, outlineWidth, boxShadow } = getComputedStyle(a);
    return { visible: a.matches(":focus-visible"), drawn: (outlineStyle !== "none" && Number.parseFloat(outlineWidth) > 0) || /[1-9][\d.]*px/.test(boxShadow) };
  });
  await onPage("/fr/installation/", DESKTOP, async (page) => {
    const brand = page.locator(".kz-site-bar a").first();
    assert.deepEqual(await outlineOf(brand), { visible: false, drawn: false }, "on load");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    assert.deepEqual(await outlineOf(brand), { visible: true, drawn: true }, "after Tab");
    await page.reload();
    await brand.click();
    await addressOnce(page, "/fr/");
    assert.deepEqual(await outlineOf(page.locator(".kz-site-bar a").first()), { visible: false, drawn: false }, "after a click");
  });
});

test("the frame passes axe", async () => {
  for (const locale of LOCALES) {
    for (const path of [WORDS[locale].path, LOST[locale]]) {
      for (const colorScheme of ["light", "dark"]) {
        for (const width of [360, 1440]) {
          await onPage(path, { viewport: { width, height: 900 }, colorScheme, reducedMotion: "reduce" }, async (page) => {
            assert.deepEqual(await axeFindings(page), [], `${path} ${colorScheme} ${width}`);
          });
        }
      }
    }
  }
});
