import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// From page to page and from one language to the other without a blank flash (krizaka-internal#8359). The motion is @krizaka/ui's; the
// site says where it applies and keeps it to opacity: on a public page nothing moves.
const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const css = read("app/globals.css");
const library = read("../../packages/ui/src/motion.css");

/** What stands between the braces opened by `head`, on one line. */
function blockOf(sheet, head) {
  assert.ok(sheet.includes(head), `${head} is in the stylesheet`);
  const from = sheet.indexOf("{", sheet.indexOf(head));
  let depth = 0;
  for (let at = from; at < sheet.length; at++) {
    if (sheet[at] === "{") depth++;
    if (sheet[at] === "}" && --depth === 0) return sheet.slice(from + 1, at).replace(/\s+/g, " ").trim();
  }
  return assert.fail(`${head} never closes`);
}

test("an inside link changes the page through one transition: the page, never the menu, the bar or the footer", () => {
  // One per kind of page: the docs (inside Fumadocs' layout, so its menu keeps its scroll), the workspace and the home.
  assert.match(read("app/components/docs/DocsShell.tsx"), /<DocsLayout[\s\S]*>\s*<RoutePageTransition>\{children\}<\/RoutePageTransition>\s*<\/DocsLayout>/);
  for (const shell of ["WorkspaceShell", "PageShell"]) assert.match(read(`app/components/${shell}.tsx`), /<SiteBar [^>]*\/>\s*<RoutePageTransition>\{children\}<\/RoutePageTransition>/, shell);
  assert.doesNotMatch(read("app/components/SiteRoot.tsx"), /PageTransition/, "a page never fades twice");
  // Keyed by the address: a section of the same page, a filter, never fades the page.
  const wrapper = read("app/components/RoutePageTransition.tsx");
  assert.match(wrapper, /import \{ PageTransition \} from "@krizaka\/ui\/motion"/);
  assert.match(wrapper, /<PageTransition routeKey=\{usePathname\(\)\}>/);
});

test("the page changes in opacity, nothing rises, and a click during the change goes through the pictures to what has none", () => {
  assert.equal(blockOf(css, "html::view-transition-new(.kz-page)"), "animation-name: site-page-in;");
  assert.equal(blockOf(css, "@keyframes site-page-in"), "from { opacity: 0; }");
  assert.equal(blockOf(css, "\n::view-transition {"), "pointer-events: none;");
});

test("a page left while scrolled fades under the bar, never over it, and the bar keeps its place", () => {
  assert.ok(read("app/components/SiteBar.tsx").includes("[view-transition-name:site-bar]"));
  assert.equal(blockOf(css, "::view-transition-group(site-bar)"), "animation-name: none;");
});

test("French to English is another document: the two cross-fade, only when motion is allowed", () => {
  assert.equal(css.match(/@view-transition\b/g)?.length, 1);
  const allowed = css.slice(0, css.indexOf("@view-transition")).lastIndexOf("@media");
  assert.equal(blockOf(css.slice(allowed), "@media (prefers-reduced-motion: no-preference)"), "@view-transition { navigation: auto; }");
  // Reduced motion: the library cuts every view transition of the document.
  assert.match(library, /prefers-reduced-motion: reduce\)[^}]*::view-transition-new\(\*\) \{ animation: none !important/);
});

test("nothing in the bar runs for ever: its mark is drawn at rest, like the menu's", () => {
  const marks = ["SiteBar", "docs/DocsShell"].flatMap((name) => read(`app/components/${name}.tsx`).match(/<(?:KrizakaLogo|ProductLogo)\b[^>]*>/g) ?? []);
  assert.equal(marks.length, 2);
  for (const mark of marks) assert.match(mark, /animated=\{false\}/);
});
