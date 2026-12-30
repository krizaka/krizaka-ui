// What the tests of the export share (tests/export/*.test.mjs, run by scripts/home-geometry.mjs on the served folder `out/`): the
// address it is served at, and a browser. CI serves it with `python3 -m http.server`, which answers a missing address with a page of
// its own; the browser here gets the site's 404.html, status kept, as the hosts do.
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { after } from "node:test";
import { fileURLToPath } from "node:url";

const need = (name) => process.env[name] ?? assertSet(name);
function assertSet(name) {
  throw new Error(`${name} is not set: run node apps/site/scripts/home-geometry.mjs --base … --playwright … --axe …`);
}

/** Where the export is served, without a trailing slash. */
export const BASE = need("SITE_EXPORT_BASE");
const OUT = new URL("../../out/", import.meta.url);

/** A file of the export, as text. */
export const readExport = (file) => readFileSync(new URL(file, OUT), "utf8");

/** Is there a file behind this address? A folder is served by its index.html. */
export function isServed(pathname) {
  const file = fileURLToPath(new URL(`.${decodeURIComponent(pathname)}`, OUT));
  return existsSync(pathname.endsWith("/") ? `${file}index.html` : file);
}

let browser;
after(() => browser?.close());

async function launch() {
  const { chromium } = createRequire(import.meta.url)(need("SITE_EXPORT_PLAYWRIGHT"));
  browser ??= await chromium.launch();
  return browser;
}

/** A page of a fresh visitor. `options` are Playwright's context options (viewport, locale, colorScheme…). */
export async function visit(options = {}) {
  const context = await (await launch()).newContext(options);
  await context.route(
    (url) => url.origin === BASE,
    (route) => {
      const missing = route.request().resourceType() === "document" && !isServed(new URL(route.request().url()).pathname);
      return missing ? route.fulfill({ status: 404, contentType: "text/html; charset=utf-8", body: readExport("404.html") }) : route.continue();
    },
  );
  return context.newPage();
}

/** What a page's address is once it has settled: path, query and anchor. */
export async function addressOnce(page, pathname) {
  await page.waitForURL((url) => url.pathname === pathname, { timeout: 10000 });
  return page.evaluate(() => location.pathname + location.search + location.hash);
}

/** What axe finds on a page (WCAG 2.x A and AA, and its best practices): the rule and the elements, one line each. */
export async function axeFindings(page) {
  await page.addScriptTag({ path: need("SITE_EXPORT_AXE") });
  return page.evaluate(async () => {
    const { violations } = await globalThis.axe.run(document, { resultTypes: ["violations"] });
    return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" ; ")}`);
  });
}
