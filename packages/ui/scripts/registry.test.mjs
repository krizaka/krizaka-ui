// The registry is complete and documented — by the code: every component has its `meta.ts` (summary, when to use and
// not, best practices, accessibility, platforms, status, related components) and its named examples, every prop it
// declares has a JSDoc description, and every example is short and imports the components the way a product does.
// A primitive without its documentation fails here, before it can reach ui.krizaka.com.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

import { describe, expect, it } from "vitest";

import { parityProblems } from "../../../tools/parity.mjs";
import { betaImportProblems, sizeRowProblems, trialProblems } from "./beta.mjs";
import { betaNames, collectBetas, collectRegistry, collectTemplates, componentNames, exampleFileOf, EXAMPLES, metaFileOf, nativeOnlyNames, nativeScreenshotsOf, PKG, primitiveNames, readMeta, templatePurposes } from "./registry.mjs";

const pkg = JSON.parse(readFileSync(join(PKG, "package.json"), "utf8"));
const registry = await collectRegistry();
const names = primitiveNames();
const all = componentNames();
/** The components and the betas: the same rules of documentation and of examples hold for both. */
const documented = [...all, ...betaNames()];
const metas = Object.fromEntries(await Promise.all(documented.map(async (name) => [name, await readMeta(name)])));
const nativeIndex = readFileSync(join(PKG, "src", "native", "index.ts"), "utf8");
const nativeExports = new Set([...nativeIndex.matchAll(/\b([A-Za-z]\w*)\b/g)].map((m) => m[1]));
const PLATFORMS = ["web", "native", "both"];
const exportsOf = (file) => {
  const source = readFileSync(file, "utf8");
  const declared = [...source.matchAll(/\bexport\s+(?:async\s+)?(?:function|const|type|class|interface)\s+([A-Za-z]\w*)/g)].map((m) => m[1]);
  // `export { a, type B as C };` lists what a headless module shares between web and native.
  const listed = [...source.matchAll(/\bexport\s*\{([^}]*)\}(?!\s*from)/g)].flatMap((m) => m[1].split(",").map((n) => n.trim().replace(/^type\s+/, "").split(/\s+as\s+/).pop()).filter(Boolean));
  return new Set([...declared, ...listed]);
};
const STATUSES = ["experimental", "stable", "beta", "deprecated"];
const DOMAINS = ["foundations", "forms", "data-display", "navigation-shell", "feedback", "maps", "media", "commerce", "identity", "abuse", "conversation", "page-blocks", "cahier"];
const CATEGORIES = ["actions", "forms", "navigation", "overlays", "feedback", "data-display", "media", "blocks", "layouts", "templates", "layout", "foundations"];

/** Native examples without a story (so without a screenshot): the provider wraps every story already. */
const NO_STORY = new Set(["theme/provider"]);

const sentence = (value) => typeof value === "string" && value.trim().length >= 8;

describe("registry", () => {
  it("lists every primitive and every native-only component, and only them (not marks, motion)", () => {
    expect(registry.map((item) => item.name)).toEqual(all);
    expect(names).toEqual(expect.arrayContaining(["cn", "slot", "button", "dialog", "command", "progress"]));
    expect(nativeOnlyNames()).toEqual(expect.arrayContaining(["segmented", "txt"]));
    for (const excluded of ["native", "marks", "motion", "glyph", "test"]) expect(all).not.toContain(excluded);
    for (const name of names) expect(pkg.exports[`./${name}`], `./${name} is an entry of the package`).toBeDefined();
  });

  it.each(names)("%s has its sources and its dependencies", (name) => {
    const item = registry.find((i) => i.name === name);
    expect(item.type).toBe("primitive");
    expect(item.demo?.content).toContain("export default function");
    expect(item.files.length).toBeGreaterThan(0);
    for (const file of item.files) expect(file.content.length).toBeGreaterThan(0);
    for (const dependency of item.registryDependencies) expect(names).toContain(dependency);
    for (const dependency of item.dependencies) {
      const [, pkgName, range] = dependency.match(/^(@?[^@]+)@(.+)$/);
      // A workspace sibling (`workspace:^`) is listed with the range it is published with.
      const declared = pkg.dependencies[pkgName];
      expect(String(declared).startsWith("workspace:") ? range.startsWith("^") : declared === range, `${pkgName}: ${declared} → ${range}`).toBe(true);
    }
  });

  it.each(names)("%s: every prop it declares has a description", (name) => {
    const item = registry.find((i) => i.name === name);
    const undocumented = item.props.flatMap((c) => c.props.filter((p) => !p.description.trim()).map((p) => `${c.component}.${p.name}`));
    expect(undocumented, "add a JSDoc comment on these props").toEqual([]);
  });

  it("documents the props of the components (own props only, variants included, DOM and Radix props left out)", () => {
    const button = registry.find((i) => i.name === "button").props.find((c) => c.component === "Button");
    const props = Object.fromEntries(button.props.map((p) => [p.name, p]));
    expect(Object.keys(props).sort()).toEqual(["announce", "asChild", "indicator", "loading", "magnetic", "progress", "shape", "shimmer", "size", "status", "variant"]);
    expect(props.variant).toMatchObject({ default: "secondary", required: false });
    expect(props.variant.type).toContain('"primary"');
    const dialog = registry.find((i) => i.name === "dialog").props.find((c) => c.component === "AlertDialog");
    expect(dialog.props.find((p) => p.name === "confirmLabel")).toMatchObject({ required: true, type: "string" });
  });

  it.each(all.filter((name) => metas[name]?.native))("%s: every prop its native components declare has a description", (name) => {
    const item = registry.find((i) => i.name === name);
    const undocumented = item.native.props.flatMap((c) => c.props.filter((p) => !p.description.trim()).map((p) => `${c.component}.${p.name}`));
    expect(undocumented, "add a JSDoc comment on these props (src/native)").toEqual([]);
  });

  it("documents the props of the native components too (own props only, Pressable's left out)", () => {
    const button = registry.find((i) => i.name === "button").native.props.find((c) => c.component === "Button");
    const props = Object.fromEntries(button.props.map((p) => [p.name, p]));
    expect(props.label).toMatchObject({ required: true, type: "string" });
    expect(props.onPress, "inherited from Pressable").toBeUndefined();
  });
});

describe("documentation carried by the code (meta.ts)", () => {
  it.each(documented)("%s has a complete meta.ts", (name) => {
    const meta = metas[name];
    expect(meta, `${relative(PKG, metaFileOf(name))} exports \`meta\``).toBeTruthy();
    expect(meta.title.trim().length, "title").toBeGreaterThan(1);
    expect(sentence(meta.summary), "summary").toBe(true);
    expect(STATUSES).toContain(meta.status);
    expect(CATEGORIES).toContain(meta.category);
    expect(DOMAINS, `${name} needs a domain of ADR-008 §3`).toContain(meta.domain);
    if (meta.status === "experimental") expect(meta.adoption, "an experimental component names its first consumer's issue").toMatch(/^[\w.-]+#\d+$/);
    else expect(meta.adoption, "only an experimental component has an adoption issue").toBeUndefined();
    expect(PLATFORMS).toContain(meta.platforms);
    if (meta.status === "deprecated") {
      expect(meta.deprecated, "a deprecated component says since, removedIn and why").toMatchObject({ since: expect.stringMatching(/^\d+\.\d+\.\d+$/), removedIn: expect.stringMatching(/^\d+\.0\.0$/) });
      expect(sentence(meta.deprecated.reason), "deprecated.reason").toBe(true);
      if (meta.deprecated.use) expect(all, `deprecated.use "${meta.deprecated.use}"`).toContain(meta.deprecated.use);
    } else expect(meta.deprecated, "only a deprecated component has a deprecation").toBeUndefined();
    if (meta.native?.deprecated) {
      expect(meta.status, "a native-only deprecation belongs to a component that stays on the web").not.toBe("deprecated");
      expect(meta.native.deprecated, "native.deprecated").toMatchObject({ since: expect.stringMatching(/^\d+\.\d+\.\d+$/), removedIn: expect.stringMatching(/^\d+\.0\.0$/) });
      expect(sentence(meta.native.deprecated.reason), "native.deprecated.reason").toBe(true);
    }
    expect(meta.whenToUse.length, "whenToUse").toBeGreaterThan(0);
    expect(meta.whenNotToUse.length, "whenNotToUse").toBeGreaterThan(0);
    expect(meta.bestPractices.length, "bestPractices").toBeGreaterThan(0);
    expect(meta.accessibility.notes.length, "accessibility.notes").toBeGreaterThan(0);
    for (const text of [...meta.whenToUse, ...meta.bestPractices, ...meta.accessibility.notes]) expect(sentence(text), text).toBe(true);
    for (const { when, use } of meta.whenNotToUse) {
      expect(sentence(when), when).toBe(true);
      if (use) expect(all, `whenNotToUse.use "${use}"`).toContain(use);
    }
    for (const { keys, action } of meta.accessibility.keyboard) expect(keys.length > 0 && sentence(action)).toBe(true);
    expect(meta.related.length, "related").toBeGreaterThan(0);
    for (const related of meta.related) {
      expect(all, `related "${related}"`).toContain(related);
      expect(related).not.toBe(name);
    }
  });

  it.each(documented)("%s: platforms match its web and native sides", (name) => {
    const meta = metas[name];
    const expected = meta.web && meta.native ? "both" : meta.native ? "native" : "web";
    expect(meta.platforms).toBe(expected);
    expect(Boolean(meta.web), "a web side ⇔ an entry of the package").toBe(!nativeOnlyNames().includes(name));
    if (meta.native) {
      expect(existsSync(join(PKG, "src", "native", `${name}.tsx`)), `src/native/${name}.tsx`).toBe(true);
      // A component with its own entry (`@krizaka/ui/native/<name>`: it needs an Expo module) exports from its file.
      const own = meta.native.entry ? exportsOf(join(PKG, "src", "native", `${name}.tsx`)) : nativeExports;
      if (meta.native.entry) expect(meta.native.entry).toBe(`@krizaka/ui/native/${name}`);
      if (meta.native.entry) expect(pkg.exports[`./native/${name}`], `./native/${name} is an entry of the package`).toBeDefined();
      for (const imported of meta.native.imports) expect(own, `${imported} is exported by ${meta.native.entry ?? "@krizaka/ui/native"}`).toContain(imported);
      if (meta.web) expect(meta.native.differences.length, "what differs from the web API").toBeGreaterThan(0);
    }
  });

  // The parity matrix (ui.krizaka.com/platforms): a new web component without a native and a desktop decision fails here.
  it.each(documented)("%s: decides web · native · desktop (meta.parity)", (name) => {
    expect(parityProblems(name, metas[name], all), "complete meta.parity (src/meta.ts: Parity)").toEqual([]);
  });

  it.each([...names, ...betaNames()])("%s: the web imports are exported by its entry", async (name) => {
    const entry = await import(`../src/${name === "cn" ? "cn.ts" : `${name}/index.ts`}`);
    // A heavier part has its own entry beside the index (`media-gallery/player-index.ts` = `@krizaka/ui/media-player`).
    const own = name === "cn" ? [] : readdirSync(join(PKG, "src", name)).filter((f) => f.endsWith("-index.ts"));
    const parts = await Promise.all(own.map((f) => import(`../src/${name}/${f}`)));
    for (const imported of metas[name].web.imports) {
      const where = [entry, ...parts].find((module) => imported in module);
      expect(where, `@krizaka/ui/${name} (or one of its own entries) exports ${imported}`).toBeDefined();
    }
  });
});

describe("examples (registry/examples)", () => {
  const sides = documented.flatMap((name) =>
    ["web", "native"].flatMap((platform) => (metas[name]?.[platform]?.examples ?? []).map((example) => [name, platform, example.name, example])),
  );

  it.each(documented)("%s has at least one example per platform it exists on", (name) => {
    const meta = metas[name];
    if (meta.web) expect(meta.web.examples.length).toBeGreaterThan(0);
    if (meta.native) expect(meta.native.examples.length).toBeGreaterThan(0);
  });

  it.each(sides)("%s/%s/%s: a file, at most 40 lines, imported as a product imports", (name, platform, file, example) => {
    expect(file).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(example.title.trim().length, "title").toBeGreaterThan(1);
    expect(sentence(example.description), "description").toBe(true);
    const path = exampleFileOf(name, platform, file);
    expect(existsSync(path), relative(PKG, path)).toBe(true);
    const source = readFileSync(path, "utf8");
    const max = example.template ? 160 : 40;
    expect(source.trimEnd().split("\n").length, `at most ${max} lines`).toBeLessThanOrEqual(max);
    expect(source).toContain("export default function");
    // @krizaka/query too: a server table or an infinite list reads its data the way a product does; zod: a form is a schema; @krizaka/org: a site builds its footer from it.
    const allowed = platform === "web" ? /^(@krizaka\/ui(\/[a-z-]+){0,2}|@krizaka\/query|@krizaka\/org|react|zod)$/ : /^(@krizaka\/ui\/native(\/[a-z-]+)?|@krizaka\/query|react|react-native|react-native-svg|zod)$/;
    for (const [, specifier] of source.matchAll(/from\s+"([^"]+)"/g)) {
      expect(specifier, "an example imports what a product imports, never a relative path or Storybook").toMatch(allowed);
      // …and only an entry the package publishes (a nested one too: `@krizaka/ui/app-header/search`).
      if (specifier.startsWith("@krizaka/ui/")) expect(Object.keys(pkg.exports), `${specifier} is an export of package.json`).toContain(`.${specifier.slice("@krizaka/ui".length)}`);
    }
  });

  it.each(sides.filter(([, platform]) => platform === "native"))("%s/%s/%s: a story, and its screenshots in both themes", (name, _platform, file) => {
    // A React Native example has no live preview on the web: the docs show its story's screenshots (dark and light).
    if (NO_STORY.has(`${name}/${file}`)) return;
    expect(nativeScreenshotsOf(name, file), `apps/storybook/__screenshots__/linux/native-${name.replace(/-/g, "")}--${file}--{dark,light}.png`).not.toBeNull();
  });

  it("has no example file that its meta.ts does not list", () => {
    const listed = new Set(sides.map(([name, platform, file]) => relative(EXAMPLES, exampleFileOf(name, platform, file))));
    const files = readdirSync(EXAMPLES, { recursive: true }).filter((f) => f.endsWith(".tsx"));
    expect(files.filter((f) => !listed.has(f))).toEqual([]);
  });

  it("puts the examples in the registry, with their code", () => {
    const button = registry.find((i) => i.name === "button");
    expect(button.web.import).toBe('import { Button, IconButton } from "@krizaka/ui/button";');
    expect(button.native.import).toBe('import { Button, IconButton } from "@krizaka/ui/native";');
    expect(button.web.examples[0]).toMatchObject({ name: "save-flow", module: "@krizaka/ui/registry/examples/button/save-flow" });
    expect(button.native.examples[0].path).toBe("examples/button/native/primary.tsx");
    expect(button.native.examples[0].code).toContain('from "@krizaka/ui/native"');
  });
});

describe("templates grouped by intent", () => {
  const templates = collectTemplates(registry);

  it("gives every template a purpose and a why, and only templates", () => {
    const purposes = Object.keys(templatePurposes);
    expect(templates.length).toBeGreaterThan(0);
    for (const t of templates) {
      expect(purposes, `${t.component}/${t.name}: purpose`).toContain(t.purpose);
      expect(sentence(t.why), `${t.component}/${t.name}: why`).toBe(true);
    }
    for (const item of registry) {
      for (const example of [...(item.web?.examples ?? []), ...(item.native?.examples ?? [])]) {
        if (!example.template) expect(example.purpose ?? example.why, `${item.name}/${example.name} is not a template`).toBeUndefined();
      }
    }
  });

  it("describes each group in one line, and every group holds at least one template", () => {
    for (const [purpose, group] of Object.entries(templatePurposes)) {
      expect(group.title.length, purpose).toBeGreaterThan(2);
      expect(group.useWhen, purpose).toMatch(/^You come here when /);
      expect(templates.filter((t) => t.purpose === purpose).length, `${purpose} has templates`).toBeGreaterThan(0);
    }
  });

  it("lists the templates in the index, in the order of the groups", () => {
    const order = Object.keys(templatePurposes);
    const ranks = templates.map((t) => order.indexOf(t.purpose));
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
  });
});

describe("betas (@krizaka/ui/beta/<name>): a trial has a screen, an issue, an owner and a review date", () => {
  const betas = betaNames();
  const today = "2027-01-10";
  const trial = { screen: "Folioviv · booking", issue: "krizaka-internal#8349", owner: "ui-builder", reviewBy: "2027-03-20" };

  it("accepts a complete trial whose review date is ahead", () => {
    expect(trialProblems("beta/wave", trial, today)).toEqual([]);
    expect(trialProblems("beta/wave", { ...trial, reviewBy: today }, today), "the day itself is still on time").toEqual([]);
  });

  it.each(["screen", "issue", "owner", "reviewBy"])("fails and names a beta without its %s", (field) => {
    expect(trialProblems("beta/wave", { ...trial, [field]: undefined }, today).join()).toMatch(new RegExp(`beta/wave.*${field}`));
    expect(trialProblems("beta/wave", { ...trial, [field]: " " }, today).join()).toMatch(new RegExp(`beta/wave.*${field}`));
  });

  it("fails and names a beta with no trial at all, or an issue or a date it cannot read", () => {
    expect(trialProblems("beta/wave", undefined, today)).toHaveLength(4);
    expect(trialProblems("beta/wave", { ...trial, issue: "8349" }, today).join()).toContain("issue");
    expect(trialProblems("beta/wave", { ...trial, reviewBy: "March" }, today).join()).toContain("reviewBy");
    expect(trialProblems("beta/wave", { ...trial, reviewBy: "2027-02-31" }, today).join(), "not a day of the calendar").toContain("reviewBy");
  });

  it("fails once the review date has passed, or when it is more than 90 days away, and says the three ways out", () => {
    for (const reviewBy of ["2027-01-09", "2027-04-11"]) {
      const [problem, ...others] = trialProblems("beta/wave", { ...trial, reviewBy }, today);
      expect(others).toEqual([]);
      expect(problem).toMatch(/beta\/wave.*promote.*rework.*remove/s);
    }
    expect(trialProblems("beta/wave", { ...trial, reviewBy: "2027-04-10" }, today), "90 days to the day").toEqual([]);
  });

  it("fails when a stable entry imports a beta, by path or through the package, and names both", () => {
    const files = [
      { path: "toc/toc.tsx", source: 'import { ListShift } from "../beta/list-shift";' },
      { path: "shop/hero/index.ts", source: 'export { ListShift } from "../../beta/list-shift";' },
      { path: "tabs/tabs.tsx", source: 'const lazy = () => import("@krizaka/ui/beta/step-transition");' },
      { path: "beta/list-shift/list-shift.tsx", source: 'import { play } from "../play";' },
      { path: "agenda/agenda.tsx", source: 'import { tv } from "tailwind-variants";' },
    ];
    expect(betaImportProblems(files)).toEqual([expect.stringContaining("toc/toc.tsx"), expect.stringContaining("shop/hero/index.ts"), expect.stringContaining("tabs/tabs.tsx")]);
  });

  it("fails when a beta has no size-limit row of its own", () => {
    const rows = [{ name: "./beta/wave (a note)", path: "dist/beta/wave.js", limit: "1 kB" }];
    expect(sizeRowProblems(["beta/wave"], rows)).toEqual([]);
    expect(sizeRowProblems(["beta/wave", "beta/tide"], rows)).toEqual([expect.stringContaining("beta/tide")]);
  });

  it("holds the betas of the package to these rules", () => {
    const sources = readdirSync(join(PKG, "src"), { recursive: true })
      .filter((file) => /\.tsx?$/.test(file) && !/\.(test|stories)\.tsx?$/.test(file))
      .map((path) => ({ path, source: readFileSync(join(PKG, "src", path), "utf8") }));
    expect(betas.flatMap((name) => trialProblems(name, metas[name]?.trial, new Date().toISOString().slice(0, 10)))).toEqual([]);
    expect(betaImportProblems(sources)).toEqual([]);
    expect(sizeRowProblems(betas, pkg["size-limit"])).toEqual([]);
  });

  it("only a beta carries a trial, and no beta is in the stable registry", () => {
    expect(names.filter((name) => metas[name]?.trial)).toEqual([]);
    expect(registry.filter((item) => item.name.startsWith("beta"))).toEqual([]);
  });
});

describe("the betas are documented like the components", async () => {
  const items = await collectBetas();

  it("lists every folder of src/beta, with its trial, its entry and its status", () => {
    expect(items.map((item) => item.name)).toEqual(betaNames());
    for (const item of items) {
      expect(item.trial, item.name).toEqual(metas[item.name].trial);
      expect(item.status, item.name).toBe("beta");
      expect(pkg.exports[`./${item.name}`], `./${item.name} is an entry of the package`).toBeDefined();
      expect(item.web.import).toContain(`from "@krizaka/ui/${item.name}"`);
      expect(item.files.length).toBeGreaterThan(0);
    }
  });

  it("describes every prop a beta declares", () => {
    const undocumented = items.flatMap((item) => item.props.flatMap((c) => c.props.filter((p) => !p.description.trim()).map((p) => `${item.name}: ${c.component}.${p.name}`)));
    expect(undocumented, "add a JSDoc comment on these props").toEqual([]);
  });
});
