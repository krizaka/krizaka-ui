// The usage inventory (krizaka-ui#837, ADR-008): parsing, resolution, sizes and the verdict rules, on fixtures.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { budgets, builtOn, carryFacts, checkBudgets, checkInventory, clonePlan, closureSize, CONSUMERS, decideAll, domainBudgets, domainOf, DOMAINS, entryOf, gitHead, locate, lowerBudgets, parseImports, parseLimit, PAUSED, pinnedHeads, readDecisions, readMeta, readMockups, readPriorAudit, rederive, restoredScan, toMarkdown, verdict, walk } from "./usage-inventory.mjs";

test("parseImports finds every @krizaka/ui and @krizaka/motion specifier, and the names taken from the barrels", () => {
  const src = [
    'import { Button } from "@krizaka/ui/button";',
    'import "@krizaka/ui/blocks.css";',
    '@import "@krizaka/ui/motion.css";',
    'const Map = dynamic(() => import("@krizaka/ui/map"));',
    'vi.mock("@krizaka/ui/router", () => ({}));',
    'import { Screen, type Txt, Card as C } from "@krizaka/ui/native";',
    'import { orbit } from "@krizaka/motion/core";',
    'const s = "@krizaka/ui/not-an-import";',
  ].join("\n");
  const { specifiers, names } = parseImports(src);
  assert.deepEqual(specifiers.sort(), ["@krizaka/motion/core", "@krizaka/ui/blocks.css", "@krizaka/ui/button", "@krizaka/ui/map", "@krizaka/ui/motion.css", "@krizaka/ui/native", "@krizaka/ui/router"]);
  assert.deepEqual(names.filter((n) => n.from === "@krizaka/ui/native").map((n) => n.name), ["Screen", "Txt", "Card"]);
});

test("entryOf resolves a specifier to its export key, wildcards included, and flags an unknown one", () => {
  const keys = new Set([".", "./button", "./shop", "./shop/hero", "./registry/*"]);
  assert.deepEqual(entryOf("@krizaka/ui", keys), { pkg: "ui", entry: "." });
  assert.deepEqual(entryOf("@krizaka/ui/shop/hero", keys), { pkg: "ui", entry: "shop/hero" });
  assert.deepEqual(entryOf("@krizaka/ui/registry/button.json", keys), { pkg: "ui", entry: "registry/*" });
  assert.equal(entryOf("@krizaka/ui/gone", keys).unknown, true);
  assert.equal(entryOf("@krizaka/motion/core", new Set(["./core"])).pkg, "motion");
});

test("readMeta reads the registry fields as text", () => {
  const meta = readMeta(`export const meta = {\n  title: "Tabs",\n  status: "deprecated",\n  deprecated: { since: "3.55.0", removedIn: "4.0.0", use: "list", reason: "x" },\n  category: "navigation",\n  platforms: "both",\n  native: {\n    imports: ["Tabs", "TabBar"],\n  },\n};`);
  assert.equal(meta.title, "Tabs");
  assert.equal(meta.status, "deprecated");
  assert.equal(meta.category, "navigation");
  assert.equal(meta.deprecatedUse, "list");
  assert.deepEqual(meta.nativeImports, ["Tabs", "TabBar"]);
});

test("readPriorAudit takes ADR-006's merges and the issues that keep an entry", () => {
  const { merges, issues } = readPriorAudit([
    "| `chip-row` | — | — | **merge** (#675) | into chip (`Chip.Group`) |",
    "| `glossary-term` | — | — | **keep** | keep: folioviv#260 |",
    "| `button` | Oz 76 | www 8 | **keep** | keep: products |",
  ].join("\n"));
  assert.equal(merges.get("chip-row"), "chip");
  assert.equal(issues.get("glossary-term"), "folioviv#260");
  assert.equal(issues.has("button"), false);
});

test("domainOf: an override first, then the category, then the parent entry", () => {
  assert.equal(domainOf("map", "data-display"), "maps");
  assert.equal(domainOf("field", "forms"), "forms");
  assert.equal(domainOf("shop/hero", null, "blocks"), "commerce");
  assert.equal(domainOf("doodle", "blocks"), "cahier");
  assert.equal(domainOf("nav-bar", "navigation"), "navigation-shell");
  assert.equal(domainOf("mystery", null), null);
});

test("closureSize sums the gzip of an entry and the chunks it imports, once each", () => {
  const dist = mkdtempSync(join(tmpdir(), "inv-dist-"));
  writeFileSync(join(dist, "a.js"), 'import "./chunk-1.js";\nimport { x } from "./chunk-2.js";\nexport { x };');
  writeFileSync(join(dist, "chunk-1.js"), 'import "./chunk-2.js";\nconsole.log(1);');
  writeFileSync(join(dist, "chunk-2.js"), "export const x = 2;");
  const size = closureSize(dist, "a.js");
  assert.ok(size > 0);
  assert.equal(closureSize(dist, "missing.js"), null);
  const one = closureSize(dist, "chunk-2.js");
  assert.ok(size > one, "the closure counts more than one chunk");
});

test("budgets reads size-limit rows by entry, comments after the name ignored", () => {
  const b = budgets([{ name: ".", limit: "8 kB" }, { name: "./native (a guard)", limit: "75 kB" }, { name: "./button", limit: "3.5 kB" }]);
  assert.equal(b.get("."), 8000);
  assert.equal(b.get("native"), 75000);
  assert.equal(b.get("button"), 3500);
});

const row = (over) => ({ name: "x", kind: "entry", status: "beta", domain: "forms", importers: {}, nativeUse: {}, live: 0, paused: 0, pausedBy: [], builtOnBy: [], issue: null, mergeInto: null, created: "2026-01-01", ...over });

test("verdict: use keeps, a merge or a deprecation wins, paused-only leaves the core, new or Cahier asks, the rest retires", () => {
  const today = "2026-10-28";
  assert.equal(verdict(row({ importers: { verikora: 2 }, live: 2 }), { today }).verdict, "keep");
  assert.equal(verdict(row({ importers: { verikora: 2 }, live: 2, mergeInto: "chip" }), { today }).verdict, "merge");
  assert.equal(verdict(row({ status: "deprecated" }), { today }).verdict, "retire");
  assert.equal(verdict(row({ paused: 3, pausedBy: ["a-product"] }), { today }).verdict, "leave-core");
  assert.equal(verdict(row({ issue: "folioviv#260" }), { today }).verdict, "keep");
  assert.equal(verdict(row({ created: "2026-10-25" }), { today }).verdict, "ask");
  assert.equal(verdict(row({ domain: "cahier" }), { today }).verdict, "ask");
  assert.equal(verdict(row({}), { today }).verdict, "retire");
});

test("a beta nobody imports yet is kept until its review date, then it goes", () => {
  const beta = (over) => row({ name: "beta/wave", created: "2026-12-26", reviewBy: "2027-03-20", ...over });
  const on = (today, over) => verdict(beta(over), { today });
  assert.equal(on("2027-03-19").verdict, "keep");
  assert.match(on("2027-03-20").why, /trial until 2027-03-20/);
  assert.equal(on("2027-03-21").verdict, "retire");
  assert.match(on("2027-03-21").why, /review date/);
  assert.equal(on("2027-03-21", USED).verdict, "keep", "a trial in use is kept: the registry test asks for its review");
});

test("a beta has its own row, read in its own folder, and it keeps nothing it is built on", () => {
  const root = fixtureRepo({
    "packages/ui/src/beta/wave/wave.tsx": 'import { Button } from "../../button";',
    "packages/ui/src/button/button.tsx": "",
  });
  assert.deepEqual([...builtOn(root, [{ name: "beta/wave", meta: {} }, { name: "button", meta: {} }])], []);
  assert.equal(readMeta('export const meta = {\n  title: "Wave",\n  trial: { screen: "Folioviv", issue: "krizaka-internal#1", owner: "ui-builder", reviewBy: "2027-03-20" },\n};').reviewBy, "2027-03-20");
});

test("checkInventory lets a new beta wait for the next inventory: its trial says who answers for it", () => {
  const fresh = { name: "beta/wave", kind: "entry", meta: { title: "Wave", domain: "feedback", status: "beta", reviewBy: "2027-03-20" } };
  assert.deepEqual(checkInventory({ inventory: { entries: [] }, rows: [fresh] }), []);
});

test("the lab alone keeps nothing", () => {
  const seen = { importers: { "motion-lab": 1 }, live: 1 };
  assert.deepEqual(verdict(row(seen), { today: "2026-10-28" }), { verdict: "retire", why: "used only by Krizaka Lab, which keeps nothing" });
  assert.equal(verdict(row({ ...seen, domain: "cahier", created: "2026-10-27" }), { today: "2026-10-28" }).verdict, "retire", "neither the notebook look nor a recent date asks for it");
});

test("a merge without an importer is a removal", () => {
  const gone = verdict(row({ name: "step-progress", mergeInto: "stepper" }), { today: "2026-10-28" });
  assert.equal(gone.verdict, "retire");
  assert.match(gone.why, /`stepper`/);
  assert.equal(verdict(row({ mergeInto: "stepper", importers: { "motion-lab": 2 }, live: 2 }), { today: "2026-10-28" }).verdict, "retire", "the lab is no importer");
  assert.equal(verdict(row({ mergeInto: "stepper", nativeUse: { folioviv: 1 }, live: 1 }), { today: "2026-10-28" }).verdict, "merge");
});

test("an approved mockup keeps an entry", () => {
  const mockups = new Map([["toc", ["blog", "krizaka-com"]]]);
  const opts = { mockups, decisions: new Map([["toc", { verdict: "retire", why: "a decision comes after" }]]), today: "2026-10-28" };
  assert.deepEqual(verdict(row({ name: "toc" }), opts), { verdict: "keep", why: "an approved mockup draws it (blog, krizaka-com)" });
  assert.equal(verdict(row({ name: "toc", importers: { blog: 2 }, live: 2 }), opts).why, "2 live importer file(s)", "live use comes first");
  assert.equal(verdict(row({ name: "tabs" }), { mockups, today: "2026-10-28" }).verdict, "retire");
});

test("decideAll: « built on » keeps an entry only when what is built on it is kept", () => {
  const today = "2026-10-28";
  const rows = [
    row({ name: "card", importers: { folioviv: 4 }, live: 4 }),
    row({ name: "slot", builtOnBy: ["card"] }),
    row({ name: "glyph", builtOnBy: ["gone"] }),
    row({ name: "gone", status: "deprecated" }),
  ];
  const v = Object.fromEntries(decideAll(rows, { today }).map((r) => [r.name, r.verdict]));
  assert.deepEqual(v, { card: "keep", slot: "keep", glyph: "retire", gone: "retire" });
  const subs = decideAll([row({ name: "text-style" }), row({ name: "text-style/server", importers: { folioviv: 3 }, live: 3, mergeInto: "text-style" })], { today });
  assert.equal(subs[0].verdict, "keep", "a parent whose sub-entry is imported is used");
});

test("walk skips dependencies and build output", () => {
  const dir = mkdtempSync(join(tmpdir(), "inv-walk-"));
  for (const d of ["src", "node_modules/x", ".next/server", "dist"]) mkdirSync(join(dir, d), { recursive: true });
  writeFileSync(join(dir, "src/a.tsx"), "");
  writeFileSync(join(dir, "src/a.d.ts"), "");
  writeFileSync(join(dir, "node_modules/x/b.js"), "");
  writeFileSync(join(dir, ".next/server/c.js"), "");
  writeFileSync(join(dir, "dist/d.js"), "");
  assert.deepEqual(walk(dir).map((f) => f.slice(dir.length)), ["/src/a.tsx"]);
});

test("locate: a fixed local folder, else the inventory's own cache (never the codegraph index, which sits on any commit), with the site's sub-folder", () => {
  const cache = mkdtempSync(join(tmpdir(), "inv-cache-"));
  assert.equal(locate({ local: "/fixed" }, [cache]), "/fixed");
  assert.equal(locate({ repo: "krizaka-ts", sub: "site" }, [cache]), join(cache, "krizaka-ts", "site"));
  assert.doesNotMatch(locate({ repo: "folioviv" }), /krizaka-index/);
});

test("pinnedHeads: the commit each consumer had in the committed inventory is the one the next run reads", () => {
  const prior = { consumers: [{ name: "folioviv", sha: "a".repeat(40) }, { name: "blog", sha: null }, { name: "krizaka-com", sha: "b".repeat(40) }] };
  const list = [{ name: "folioviv", repo: "folioviv" }, { name: "blog", repo: "krizaka-blog" }, { name: "ui-site", local: "/x" }];
  assert.deepEqual(pinnedHeads(list, prior), { folioviv: "a".repeat(40) });
  assert.deepEqual(pinnedHeads(list, null), {}, "no committed inventory: nothing pinned, the clone takes main");
});

test("every repository that imports the library is a consumer of the list", () => {
  const read = Object.fromEntries(CONSUMERS.filter((c) => c.repo).map((c) => [c.name, c.sub ? `${c.repo}/${c.sub}` : c.repo]));
  assert.deepEqual(read, {
    verikora: "verikora",
    folioviv: "folioviv",
    kridoc: "kridoc",
    "sovkora-web": "sovkora/apps/web",
    "sovkora-mobile": "sovkora/apps/mobile",
    "sovkora-desktop": "sovkora/apps/desktop",
    "agents-console": "krizaka-agents/src/krizaka_agents/console/web/app",
    "agents-site": "krizaka-agents-site/site",
    "krizaka-com": "krizaka-com",
    blog: "krizaka-blog",
    "java-site": "krizaka-java/site",
    "ts-site": "krizaka-ts/site",
    "motion-lab": "krizaka-lab",
  });
});

test("two consumers of one repository share its clone", () => {
  const web = { name: "web", repo: "shop", sub: "apps/web" };
  const phone = { name: "phone", repo: "shop", sub: "apps/mobile" };
  const list = [web, phone, { name: "blog", repo: "blog" }, { name: "here", local: "/x" }];
  const sha = "a".repeat(40);
  assert.deepEqual(clonePlan(list, { web: sha }), [{ repo: "shop", want: sha }, { repo: "blog", want: "main" }], "a new consumer reads the commit its repository is pinned at");
  assert.deepEqual(clonePlan([phone, web], { web: sha }), [{ repo: "shop", want: sha }], "in any order");
  assert.deepEqual([locate(web, ["/cache"]), locate(phone, ["/cache"])], ["/cache/shop/apps/web", "/cache/shop/apps/mobile"]);
});

test("carryFacts: what this checkout cannot measure (no dist, shallow history) is carried from the committed row, never zeroed", () => {
  const row = { name: "button", sizeGzip: null, lastChange: "2026-10-29", created: "2026-10-29" };
  const was = { name: "button", sizeGzip: 1200, lastChange: "2026-09-01", created: "2026-01-02" };
  assert.deepEqual(carryFacts(row, was, { hasDist: false, shallow: true }), { name: "button", sizeGzip: 1200, lastChange: "2026-09-01", created: "2026-01-02" });
  assert.deepEqual(carryFacts({ ...row, sizeGzip: 900 }, was, { hasDist: true, shallow: false }), { ...row, sizeGzip: 900 });
  assert.deepEqual(carryFacts(row, undefined, { hasDist: false, shallow: true }), row, "a new entry has nothing to carry");
});

test("rederive: the committed inventory is regenerated from its own facts, and a hand edit of a verdict, a reason or the markdown is caught", () => {
  const entry = (name, importers, extra = {}) => ({ pkg: "ui", name, kind: "entry", title: null, category: null, status: "stable", domain: "forms", adoption: null, importers, nativeUse: {}, live: Object.values(importers).reduce((a, b) => a + b, 0), paused: 0, pausedBy: [], builtOnBy: [], issue: null, mergeInto: null, sizeGzip: 100, budget: 200, tests: 1, stories: 1, lastChange: "2026-10-01", created: "2026-01-01", ...extra });
  const base = { generated: "2026-10-28", package: { name: "@krizaka/ui", version: "1", distMeasured: null }, consumers: [], paused: [], motion: [] };
  const entries = decideAll([entry("button", { folioviv: 4 }), entry("gone", {})], { today: base.generated });
  const inventory = { ...base, entries };
  const markdown = toMarkdown(inventory);
  assert.deepEqual(rederive({ inventory, markdown }), []);
  const edited = { ...inventory, entries: entries.map((e) => (e.name === "gone" ? { ...e, verdict: "keep", why: "hand edit" } : e)) };
  assert.match(rederive({ inventory: edited, markdown: toMarkdown(edited) }).join("\n"), /gone: verdict `keep`.*regenerated `retire`/);
  assert.match(rederive({ inventory, markdown: markdown.replace("button", "buttons") }).join("\n"), /ui-usage\.md is not what the json renders/);
  const moved = { ...inventory, entries: entries.map((e) => (e.name === "button" ? { ...e, live: 99 } : e)) };
  assert.match(rederive({ inventory: moved, markdown: toMarkdown(moved) }).join("\n"), /button: live importers 99.*4/);
});

test("gitHead reads the commit from .git without running git (loose ref, packed ref, detached)", () => {
  const repo = mkdtempSync(join(tmpdir(), "inv-git-"));
  mkdirSync(join(repo, ".git/refs/heads"), { recursive: true });
  writeFileSync(join(repo, ".git/HEAD"), "ref: refs/heads/main\n");
  writeFileSync(join(repo, ".git/refs/heads/main"), "0123456789abcdef\n");
  assert.equal(gitHead(repo), "01234567");
  writeFileSync(join(repo, ".git/HEAD"), "ref: refs/heads/other\n");
  writeFileSync(join(repo, ".git/packed-refs"), "# pack-refs\nfedcba9876543210 refs/heads/other\n");
  assert.equal(gitHead(repo), "fedcba98");
  writeFileSync(join(repo, ".git/HEAD"), "aaaaaaaabbbb\n");
  assert.equal(gitHead(repo), "aaaaaaaa");
  mkdirSync(join(repo, "site"));
  assert.equal(gitHead(join(repo, "site")), "aaaaaaaa", "a folder of a checkout reads the checkout's commit");
  assert.equal(gitHead(mkdtempSync(join(tmpdir(), "inv-nogit-"))), null);
});

test("checkInventory fails an entry without a domain, a wrong domain, an experimental one without its adoption issue, and a missing row", () => {
  const entry = (name, domain, extra = {}) => ({ name, kind: "entry", domain, verdict: "keep", status: "beta", ...extra });
  const row = (name, meta, kind = "entry") => ({ name, kind, meta: { title: name, ...meta } });
  const inventory = { entries: [entry("button", "foundations"), entry("tabs", "navigation-shell")] };
  const ok = [row("button", { domain: "foundations", status: "stable" }), row("tabs", { domain: "navigation-shell", status: "beta" })];
  assert.deepEqual(checkInventory({ inventory, rows: ok }), []);

  const bad = checkInventory({
    inventory,
    rows: [
      row("button", { status: "stable" }),
      row("tabs", { domain: "forms", status: "beta" }),
      row("novel", { domain: "forms", status: "experimental" }),
      row("odd", { domain: "widgets", status: "beta", adoption: "folioviv#1" }),
    ],
  });
  const text = bad.join("\n");
  assert.match(text, /button: no `domain`/);
  assert.match(text, /tabs: the inventory says `navigation-shell`, its meta.ts says `forms`/);
  assert.match(text, /novel: experimental, so it names its first consumer's issue/);
  assert.match(text, /odd: `widgets` is not one of the thirteen domains/);
  assert.match(text, /odd: only an experimental entry has an `adoption` issue/);
});

test("checkInventory lets an experimental entry with its adoption issue be new, and flags a row whose entry is gone", () => {
  const inventory = { entries: [{ name: "gone", kind: "entry", domain: "forms", verdict: "keep", status: "beta" }] };
  const rows = [{ name: "fresh", kind: "entry", meta: { title: "Fresh", domain: "forms", status: "experimental", adoption: "folioviv#9" } }];
  const text = checkInventory({ inventory, rows }).join("\n");
  assert.doesNotMatch(text, /fresh/);
  assert.match(text, /gone: in docs\/inventory\/ui-usage.json but no longer in the package/);
});

test("parseLimit reads the number and the unit without a regex, and refuses the rest", () => {
  assert.equal(parseLimit("8 kB"), 8000);
  assert.equal(parseLimit("12.5 kB"), 12500);
  assert.equal(parseLimit("900 B"), 900);
  assert.equal(parseLimit("2KB"), 2048);
  assert.equal(parseLimit("1 MB"), 1e6);
  assert.equal(parseLimit("kB"), null);
  assert.equal(parseLimit("8 parsecs"), null);
  assert.equal(parseLimit(undefined), null);
});

test("domainBudgets sums the size-limit rows of the entries that stay, per domain", () => {
  const row = (name, domain) => ({ name, kind: "entry", meta: { domain, category: "actions" } });
  // A beta has its own size row and no room in its domain: no stable entry carries it.
  const rows = [row("button", "foundations"), row("card", "foundations"), row("old", "foundations"), row("field", "forms"), row("fresh", "forms"), row("beta/wave", "forms")];
  const inventory = { entries: [{ name: "button", verdict: "keep" }, { name: "card", verdict: "ask" }, { name: "old", verdict: "retire" }, { name: "field", verdict: "keep" }] };
  const sizeLimit = [
    { name: "./button", limit: "2 kB" },
    { name: "./card (with a note)", limit: "3 kB" },
    { name: "./old", limit: "9 kB" },
    { name: "./field", limit: "4 kB" },
    { name: "./fresh", limit: "1 kB" },
    { name: "./beta/wave", limit: "7 kB" },
  ];
  const sums = domainBudgets({ rows, inventory, sizeLimit });
  assert.equal(sums.foundations, 5000);
  assert.equal(sums.forms, 5000, "a new entry counts: it has to fit");
  assert.equal(sums.cahier, 0);
});

test("checkBudgets is a ratchet: over the frozen budget fails, below asks to lock the gain, never raised", () => {
  const frozen = { forms: 5000, media: 1000 };
  assert.deepEqual(checkBudgets({ current: { forms: 5000, media: 1000 }, frozen }), []);
  assert.match(checkBudgets({ current: { forms: 5100, media: 1000 }, frozen }).join(), /forms: .* over its frozen budget/);
  assert.match(checkBudgets({ current: { forms: 4000, media: 1000 }, frozen }).join(), /forms: .* lock the gain/);
  assert.match(checkBudgets({ current: { maps: 10 }, frozen }).join(), /maps: no frozen budget/);
  assert.deepEqual(lowerBudgets({ current: { forms: 6000, media: 500, maps: 10 }, frozen }), { forms: 5000, media: 500, maps: 10 });
});

test("restoredScan rebuilds a local-only consumer's counts from the committed inventory", () => {
  const prior = {
    consumers: [{ name: "cockpit", absent: false, head: null, files: 90 }],
    entries: [{ name: "tree-view", importers: { cockpit: 3, folioviv: 1 } }, { name: "button", importers: { folioviv: 9 } }, { name: "tag-input", importers: { cockpit: 1 } }],
  };
  const scan = restoredScan({ name: "cockpit", kind: "tool" }, prior);
  assert.equal(scan.files, 90);
  assert.equal(scan.absent, false);
  assert.deepEqual([...scan.entries], [["ui:tree-view", 3], ["ui:tag-input", 1]]);
});

test("the weekly workflow scopes its read token to the consumers it clones (zizmor: no token for every repository of the owner)", () => {
  const yml = readFileSync(new URL("../.github/workflows/usage-inventory.yml", import.meta.url), "utf8");
  const scoped = new Set(yml.match(/repositories: \|-\n((?: {12}[\w-]+\n)+)/)?.[1].split("\n").map((l) => l.trim()).filter(Boolean));
  const wanted = [...CONSUMERS, ...PAUSED].filter((c) => c.repo).map((c) => c.repo);
  assert.deepEqual(wanted.filter((r) => !scoped.has(r)), []);
});

test("a decision (docs/inventory/decisions.json) sets the verdict of an unused entry; a live importer wins over it", () => {
  const base = { name: "marquee", status: "stable", importers: {}, nativeUse: {}, pausedBy: [], paused: 0, live: 0, builtOnBy: [], issue: null, mergeInto: null, created: "2026-01-01", domain: "page-blocks" };
  const decisions = new Map([["marquee", { verdict: "leave-core", why: "leaves for the lab" }]]);
  assert.deepEqual(verdict(base, { decisions, today: "2026-10-29" }), { verdict: "leave-core", why: "leaves for the lab" });
  assert.equal(verdict({ ...base, importers: { folioviv: 2 }, live: 2 }, { decisions, today: "2026-10-29" }).verdict, "keep");
  assert.equal(verdict(base, { today: "2026-10-29" }).verdict, "retire", "without the decision the data alone says retire");
});

test("the committed inventory is exactly what its own facts regenerate (no hand edit), and the weekly run moves the pins", () => {
  const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
  const inventory = JSON.parse(read("docs/inventory/ui-usage.json"));
  assert.deepEqual(rederive({ inventory, markdown: read("docs/inventory/ui-usage.md"), decisions: readDecisions(), mockups: readMockups() }), []);
  assert.match(read(".github/workflows/usage-inventory.yml"), /usage-inventory\.mjs --latest --keep-local/);
  assert.match(read(".github/workflows/usage-inventory.yml"), /fetch-depth: 0/);
});

test("the size-limit rows of the repository keep every domain within its frozen total (krizaka-internal#4546)", () => {
  const { status, stderr } = spawnSync(process.execPath, [fileURLToPath(new URL("usage-inventory.mjs", import.meta.url)), "--budgets"], { encoding: "utf8", timeout: 30_000 });
  assert.equal(stderr, "");
  assert.equal(status, 0);
});

test("captcha is in its own domain abuse, with its own frozen 5 kB, and identity never goes back above its 24.9 kB (krizaka-internal#2285)", () => {
  assert.ok("abuse" in DOMAINS);
  assert.equal(domainOf("captcha", "forms"), "abuse");
  assert.notEqual(domainOf("avatar", "media"), "abuse");
  const frozen = JSON.parse(readFileSync(new URL("../packages/ui/size-budgets.json", import.meta.url), "utf8")).domains;
  // Ceilings, not exact values: the ratchet (ADR-008 §5) lowers a budget each time a domain shrinks (krizaka-ui#1013).
  assert.ok(frozen.abuse > 0 && frozen.abuse <= 5000, `abuse ${frozen.abuse} B: its own budget, never above 5 kB`);
  assert.ok(frozen.identity > 0 && frozen.identity <= 24900, `identity ${frozen.identity} B: never back above 24.9 kB`);
});

test("the workflow's App tokens read exactly the repositories of the cloned consumers (a retired repository fails the token, 2026-11-14)", () => {
  const workflow = readFileSync(new URL("../.github/workflows/usage-inventory.yml", import.meta.url), "utf8");
  const lists = [...workflow.matchAll(/repositories: \|-\n((?: {12}[\w.-]+\n)+)/g)].map((m) => m[1].trim().split(/\s+/).sort());
  const cloned = [...new Set(CONSUMERS.filter((c) => c.repo).map((c) => c.repo))].sort();
  assert.ok(lists.length >= 2, "both token steps list their repositories");
  for (const list of lists) assert.deepEqual(list, cloned);
});

// krizaka-internal#6083: a refresh that retires an entry lowers its domain's sum; the job that regenerates the inventory
// locks that gain in the same commit, so its pull request is born green (krizaka-ui#1135 was red from 2026-12-08 on it).
const BUDGETS_UPDATE = "node tools/usage-inventory.mjs --budgets --update";
const SIZE_BUDGETS = "packages/ui/size-budgets.json";
/** One job of usage-inventory.yml, without its comments: what GitHub runs. */
function inventoryJob(name) {
  const yml = readFileSync(new URL("../.github/workflows/usage-inventory.yml", import.meta.url), "utf8");
  const code = yml.split("\n").filter((line) => !line.trimStart().startsWith("#")).join("\n");
  const start = code.indexOf(`\n  ${name}:\n`);
  assert.ok(start >= 0, `the job ${name} exists`);
  const next = code.indexOf("\n  branch:\n", start + 1);
  return next > start ? code.slice(start, next) : code.slice(start);
}
/** The positions of the regeneration, of the budgets update and of the commit in a job, in that order. */
function assertLocksTheGain(job, regenerate, stage) {
  const regenerated = job.indexOf(regenerate);
  const locked = job.indexOf(BUDGETS_UPDATE);
  const staged = job.indexOf(stage);
  assert.ok(regenerated >= 0, `the job runs ${regenerate}`);
  assert.ok(locked > regenerated, "the budgets are lowered after the inventory is regenerated");
  assert.ok(staged > locked, "and before the commit is staged");
  const stageLine = job.slice(staged, job.indexOf("\n", staged));
  assert.ok(stageLine.includes(SIZE_BUDGETS), `${SIZE_BUDGETS} is staged with the inventory: ${stageLine.trim()}`);
}

test("the weekly refresh locks a domain's gain after regenerating, in the same commit (--budgets --update, size-budgets.json staged)", () => {
  assertLocksTheGain(inventoryJob("refresh"), "usage-inventory.mjs --latest --keep-local", "git add docs/inventory");
});

test("the branch mode locks the gain after regenerating and pushes size-budgets.json with the inventory", () => {
  assertLocksTheGain(inventoryJob("branch"), "usage-inventory.mjs --keep-local", "git add docs/inventory/ui-usage.json");
  const header = readFileSync(new URL("../.github/workflows/usage-inventory.yml", import.meta.url), "utf8").split("\non:")[0];
  assert.ok(header.includes(SIZE_BUDGETS), "the header says which files the branch mode pushes");
});

// krizaka-internal#8089: « built on » is read part by part: the native barrel re-exports everything, so it proves nothing.
/** A repository on disk: `files` maps a path to its source. */
function fixtureRepo(files) {
  const root = mkdtempSync(join(tmpdir(), "inv-repo-"));
  for (const [path, source] of Object.entries(files)) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), source);
  }
  return root;
}
/** The verdict of each row of a fixture repository, its « built on » read from the sources. */
function verdictsIn(files, rows) {
  const root = fixtureRepo(files);
  const deps = builtOn(root, rows.map((r) => ({ dir: r.name.startsWith("native") ? "native" : r.name.split("/")[0], meta: {}, ...r })));
  const facts = rows.map((r) => row({ ...r, builtOnBy: [...(deps.get(r.name) ?? [])] }));
  return Object.fromEntries(decideAll(facts, { today: "2026-10-28" }).map((r) => [r.name, r.verdict]));
}
const USED = { importers: { folioviv: 1 }, live: 1 };
const BARREL = "packages/ui/src/native/index.ts";

test("the native barrel alone keeps nothing", () => {
  const files = {
    [BARREL]: 'export { splitDuration } from "../countdown/core";\nexport { Countdown } from "./countdown";\nexport { Badge } from "./badge";',
    "packages/ui/src/native/countdown.tsx": 'import { splitDuration } from "../countdown/core";',
    "packages/ui/src/native/badge.tsx": 'import { tones } from "../recipes/native";',
    "packages/ui/src/countdown/core.ts": "",
    "packages/ui/src/badge/index.ts": "",
    "packages/ui/src/recipes/native.ts": "",
  };
  const rows = [{ name: "native", ...USED }, { name: "countdown" }, { name: "badge", nativeUse: { folioviv: 2 }, live: 2 }, { name: "recipes" }];
  assert.deepEqual(verdictsIn(files, rows), { native: "keep", countdown: "retire", badge: "keep", recipes: "keep" });
});

test("a native part a used one is built on stays", () => {
  const files = {
    [BARREL]: 'export { Screen } from "./screen";\nexport { TagChip } from "./tag-chip";',
    "packages/ui/src/native/screen.tsx": 'import { PullToRefresh } from "./pull-to-refresh";',
    "packages/ui/src/native/pull-to-refresh.tsx": "",
    "packages/ui/src/native/fab.tsx": 'import { Glyph } from "./glyph";',
    "packages/ui/src/native/glyph.tsx": "",
    "packages/ui/src/native/tag-chip.tsx": 'import { markers } from "../markers/core";',
    "packages/ui/src/markers/core.ts": "",
    "packages/ui/src/chip/index.ts": "",
  };
  const rows = [
    { name: "native:screen", kind: "native-only", ...USED },
    { name: "native:pull-to-refresh", kind: "native-only" },
    { name: "native:fab", kind: "native-only" },
    { name: "native:glyph", kind: "native-only" },
    { name: "chip", meta: { nativeImports: ["TagChip"] }, ...USED },
    { name: "markers" },
  ];
  assert.deepEqual(verdictsIn(files, rows), { "native:screen": "keep", "native:pull-to-refresh": "keep", "native:fab": "retire", "native:glyph": "retire", chip: "keep", markers: "keep" });
});

test("the native twin of a kept web entry stays, unless a decision says otherwise", () => {
  const rows = [row({ name: "video-player", ...USED }), row({ name: "native/video-player" }), row({ name: "native/vertical-video" }), row({ name: "vertical-video", builtOnBy: ["native/vertical-video"] })];
  const of = (opts) => Object.fromEntries(decideAll(rows, { today: "2026-10-28", ...opts }).map((r) => [r.name, r.verdict]));
  assert.deepEqual(of(), { "video-player": "keep", "native/video-player": "keep", "native/vertical-video": "retire", "vertical-video": "retire" });
  assert.equal(of({ decisions: new Map([["native/video-player", { verdict: "retire", why: "deprecated" }]]) })["native/video-player"], "retire");
});

test("a sub-entry its own component imports is built on by it, and its index alone keeps nothing", () => {
  const files = {
    "packages/ui/src/nav-bar/index.ts": 'export * from "./me";\nexport * from "./edge";',
    "packages/ui/src/nav-bar/session.tsx": 'import { meSchema } from "./me";',
    "packages/ui/src/nav-bar/me.ts": "",
    "packages/ui/src/nav-bar/edge.ts": "",
  };
  assert.deepEqual(verdictsIn(files, [{ name: "nav-bar", ...USED }, { name: "nav-bar/me" }, { name: "nav-bar/edge" }]), { "nav-bar": "keep", "nav-bar/me": "keep", "nav-bar/edge": "retire" });
});

test("a package of this repository keeps what it imports", () => {
  const files = {
    "packages/ui/src/stat/index.ts": "",
    "packages/ui/package.json": '{ "name": "@krizaka/ui" }',
    "packages/tailwind/package.json": '{ "name": "@krizaka/tailwind" }',
    "packages/tailwind/index.css": '@import "@krizaka/ui/motion.css";',
    "packages/charts/package.json": '{ "name": "@krizaka/charts" }',
    "packages/charts/src/kpi.tsx": 'import { Stat } from "@krizaka/ui/stat";',
    "packages/charts/src/kpi.test.tsx": 'import { Alert } from "@krizaka/ui/alert";',
    "packages/charts/registry/examples/kpi/row.tsx": 'import { Alert } from "@krizaka/ui/alert";',
  };
  const rows = [{ name: "motion.css", kind: "css" }, { name: "stat" }, { name: "alert" }];
  assert.deepEqual(verdictsIn(files, rows), { "motion.css": "keep", stat: "keep", alert: "retire" });
  const committed = committedEntry("motion.css");
  assert.deepEqual([committed.verdict, committed.why], ["keep", "built on by @krizaka/tailwind"]);
});

/** An entry of the committed list. */
function committedEntry(name) {
  const inventory = JSON.parse(readFileSync(new URL("../docs/inventory/ui-usage.json", import.meta.url), "utf8"));
  return inventory.entries.find((e) => e.name === name);
}

test("what the phone app imports is kept", () => {
  for (const name of ["native/media-picker", "native:media-picker", "native:action-sheet"]) {
    const entry = committedEntry(name);
    assert.equal(entry.verdict, "keep", name);
    assert.ok(entry.importers["sovkora-mobile"] > 0, `${name}: Sovkora's phone app imports it`);
  }
});

test("a decision to keep names its ticket", () => {
  const kept = [...readDecisions()].filter(([, d]) => d.verdict === "keep");
  assert.ok(kept.length > 0);
  assert.deepEqual(kept.filter(([, d]) => !/\b[\w-]+#\d+/.test(d.why)).map(([name]) => name), []);
});

test("every entry of an approved mockup exists", () => {
  const { exports } = JSON.parse(readFileSync(new URL("../packages/ui/package.json", import.meta.url), "utf8"));
  const drawn = [...readMockups()];
  assert.ok(drawn.length > 0);
  assert.deepEqual(drawn.map(([name]) => name).filter((name) => !Object.hasOwn(exports, name === "." ? "." : `./${name}`)), []);
  assert.deepEqual(drawn.filter(([, mockups]) => mockups.length === 0), [], "a line with no mockup left is deleted");
});
