import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { assertDistinctMarks, assertMarksDeclared, assertMarksOfficial, assertWritable, avatarFiles, brandFiles, brandIndex, BRANDS, DECLARED_MARKS, hslToRgba, OFFICIAL_MARKS, shapesOf, stalePaths, standalone, THEMES, tokensOf } from "./export-brand.mjs";

test("reads the tokens of a theme block", () => {
  const css = ":root, .theme-dark {\n  --kz-text-primary: hsl(0 0% 96%); /* x */\n}\nhtml.light {\n  --kz-text-primary: hsl(240 6% 10%);\n}\n";
  assert.deepEqual(tokensOf(css, ":root, .theme-dark"), { "--kz-text-primary": "hsl(0 0% 96%)" });
  assert.equal(tokensOf(css, "html.light")["--kz-text-primary"], "hsl(240 6% 10%)");
  assert.throws(() => tokensOf(css, ".nope"));
});

test("converts hsl() with and without alpha", () => {
  assert.equal(hslToRgba("hsl(0 0% 100%)"), "rgba(255, 255, 255, 1)");
  assert.equal(hslToRgba("hsl(0 0% 100% / 0.10)"), "rgba(255, 255, 255, 0.1)");
  assert.throws(() => hslToRgba("red"));
});

test("makes a rendered mark standalone: no stylesheet, no host token left", () => {
  const svg = '<svg width="32" height="32" viewBox="0 0 400 400" aria-hidden="true"><style>.a{}</style><circle stroke="var(--kz-border-default, color-mix(in srgb, currentColor 30%, transparent))"/></svg>';
  const out = standalone(svg, { "--kz-border-default": "hsl(0 0% 100% / 0.10)" }, 400);
  assert.ok(!out.includes("var(") && !out.includes("<style") && !out.includes("aria-hidden"));
  assert.ok(out.startsWith('<svg width="400" height="400"'));
  assert.throws(() => standalone(svg, {}, 400), /no --kz-border-default/);
});

test("makes a mark standalone without touching the sizes inside it: a mask's box stays, or the cut hides the whole layer", () => {
  const svg = '<svg width="32" height="32" viewBox="0 0 400 400" aria-hidden="true"><mask id="m" x="0" y="0" width="400" height="400"><rect width="400" height="400" fill="white"></rect></mask><g mask="url(#m)"><path d="M0 0"></path></g></svg>';
  const out = standalone(svg, {}, 400);
  assert.ok(out.startsWith('<svg width="400" height="400" viewBox="0 0 400 400">'), out.slice(0, 60));
  assert.ok(out.includes('<mask id="m" x="0" y="0" width="400" height="400">'));
  assert.ok(out.includes('<rect width="400" height="400" fill="white">'));
});

test("names the files of the library", () => {
  const files = brandFiles();
  assert.ok(files.includes("logo-dark.svg") && files.includes("mark-light-1024.png") && files.includes("avatar-500.png") && files.includes("social-preview-1280x640.png"));
  assert.equal(files.length, 2 * 2 * 5 + 3 + 8);
  for (const f of ["mark-dark-64.png", "mark-light-512.png", "lockup-dark.svg", "lockup-light.svg", "favicon.svg", "og-mark.png"]) assert.ok(files.includes(f), f);
  assert.deepEqual(avatarFiles(["person"], [256], 2), ["person-1.svg", "person-1-256.webp", "person-2.svg", "person-2-256.webp"]);
});

test("writes only brand/ and people/defaults/v1/", () => {
  assert.equal(assertWritable("brand/verikora/logo-dark.svg"), "brand/verikora/logo-dark.svg");
  assert.equal(assertWritable("people/defaults/v1/folioviv/person-1.svg"), "people/defaults/v1/folioviv/person-1.svg");
  assert.equal(assertWritable("brand/manifest.json"), "brand/manifest.json");
  assert.throws(() => assertWritable("site/home/x.png"));
  assert.throws(() => assertWritable("brand/../site/x.png"));
});

test("brand/index.json lists every URL and the producing version", () => {
  const idx = brandIndex(["sovkora"], "9.9.9", "cdn.example");
  assert.equal(idx.generatedFrom, "@krizaka/ui@9.9.9");
  assert.equal(idx.brands.sovkora["mark-dark-64"], "https://cdn.example/brand/sovkora/mark-dark-64.png");
  assert.equal(idx.brands.sovkora["favicon"], "https://cdn.example/brand/sovkora/favicon.svg");
  assert.equal(assertWritable("brand/index.json"), "brand/index.json");
});

test("names the files of the zone the export no longer produces (a brand that left)", () => {
  const files = new Map([["brand/krizaka/logo-dark.svg", Buffer.from("")], ["brand/manifest.json", Buffer.from("")]]);
  const listed = ["brand/retired/logo-dark.svg", "brand/krizaka/logo-dark.svg", "brand/manifest.json", "people/defaults/v1/retired/person-1.svg"];
  assert.deepEqual(stalePaths(listed, files), ["brand/retired/logo-dark.svg", "people/defaults/v1/retired/person-1.svg"]);
});

// ADR-026 phase D: the two regexes over 80 characters are named parts and a function; the other patterns are named. The
// expectations were recorded from the regex version (80,000 hsl() values and 80,000 paths gave no difference).
import {
  ARIA_HIDDEN,
  BRAND_FOLDER,
  ENV_LINE,
  EXTENSION,
  FILE_NAME,
  HSL_ARGUMENTS,
  hslInside,
  isWritable,
  QUOTED_VALUE,
  ROOT_TAG,
  SIZE_ATTRIBUTE,
  STYLE_BLOCK,
  TOKEN_WITH_FALLBACK,
} from "./export-brand.mjs";

test("hslInside cuts hsl( … ) and hsla( … ); HSL_ARGUMENTS reads hue, saturation, lightness and an optional alpha", () => {
  assert.equal(hslInside("hsl(  240 4% 64% )"), "240 4% 64%");
  assert.equal(hslInside("hsla(240, 4%, 64%, 0.5)"), "240, 4%, 64%, 0.5");
  assert.equal(hslInside("rgb(1 2 3)"), undefined);
  assert.equal(hslInside("hsl()"), undefined);
  assert.equal(hslInside("hsl(1) )"), undefined);
  const started = performance.now();
  for (const evil of [`hsl(${" ".repeat(200000)}`, `hsl(${" ".repeat(200000)}x`, `hsl(${"a ".repeat(100000)}`]) {
    assert.equal(hslInside(evil), undefined);
    assert.equal(HSL_ARGUMENTS.exec(`1${" ".repeat(200000)}x`), null);
  }
  assert.ok(performance.now() - started < 1000, "no super-linear backtracking");
  assert.deepEqual(HSL_ARGUMENTS.exec("240deg, 4%, 64%")?.slice(1, 4), ["240", "4", "64"]);
  assert.deepEqual(HSL_ARGUMENTS.exec("0 0% 100% / 0.10")?.slice(4), ["0.10", ""]);
  assert.deepEqual(HSL_ARGUMENTS.exec("0, 0%, 100%, 10%")?.slice(4), ["10", "%"]);
  for (const bad of ["240 4 64", "240 4% 64% 0.5", "x 4% 64%", ""]) assert.equal(HSL_ARGUMENTS.exec(bad), null, bad);
  });

test("isWritable: brand/<brand>/<file>, the defaults' folder, the two manifests and the index; nothing else", () => {
  for (const p of ["brand/krizaka/logo-dark.svg", "people/defaults/v1/verikora/person-1.svg", "brand/manifest.json", "people/defaults/v1/manifest.json", "brand/index.json"])
    assert.equal(isWritable(p), true, p);
  for (const p of ["people/defaults/v1/index.json", "brand/a/b/c", "brand//x", "brand/A/x.svg", "people/defaults/v2/a/b.svg", "site/a/b.png", "brand/krizaka/", "brand/a b/x"])
    assert.equal(isWritable(p), false, p);
  assert.ok(BRAND_FOLDER.test("folioviv") && !BRAND_FOLDER.test("Folioviv"));
  assert.ok(FILE_NAME.test("mark-dark-256.png") && !FILE_NAME.test("a b.png"));
  });

test("the SVG edit patterns find what React writes", () => {
  assert.equal("a<style>.x{}</style>b".replace(STYLE_BLOCK, ""), "ab");
  assert.equal("var(--kz-ink, color-mix(in srgb, red, blue))".replace(TOKEN_WITH_FALLBACK, (_, name) => name), "--kz-ink");
  assert.equal('<rect width="4" height="5" x="1"/>'.replace(SIZE_ATTRIBUTE, ""), '<rect x="1"/>');
  assert.equal('<svg aria-hidden="true">'.replace(ARIA_HIDDEN, ""), "<svg>");
  assert.equal(ROOT_TAG.exec('<svg width="4" viewBox="0 0 4 4"><rect width="4"/></svg>')?.[0], '<svg width="4" viewBox="0 0 4 4">');
  assert.equal("logo-dark.png".replace(EXTENSION, ""), "logo-dark");
  });

test("ENV_LINE and QUOTED_VALUE read a KEY=value line and strip matching quotes", () => {
  assert.deepEqual(ENV_LINE.exec("export KEY = 'a b'")?.slice(1), ["KEY", "'a b'"]);
  assert.equal(ENV_LINE.exec("lower=1"), null);
  assert.equal("'a b'".replace(QUOTED_VALUE, "$2"), "a b");
  assert.equal("'mixed\"".replace(QUOTED_VALUE, "$2"), "'mixed\"");
  });

test("two brands never publish the same mark: Kridoc wearing Folioviv's file is refused", () => {
  const same = Buffer.from("<svg>same</svg>");
  const files = new Map([
    ["brand/folioviv/mark-light.svg", same],
    ["brand/kridoc/mark-light.svg", same],
  ]);
  assert.throws(() => assertDistinctMarks(files), /kridoc and folioviv publish the same mark-light\.svg/);
  files.set("brand/kridoc/mark-light.svg", Buffer.from("<svg>kridoc</svg>"));
  assert.doesNotThrow(() => assertDistinctMarks(files));
  // the dark and light files of one brand may be equal to each other; only another brand's file is refused
  assert.doesNotThrow(() => assertDistinctMarks(new Map([["brand/a/mark-dark.svg", same], ["brand/a/mark-light.svg", same]])));
});

test("a published mark must carry every shape of its official file", () => {
  const official = readFileSync(new URL("../packages/ui/src/marks/official/kridoc-light.svg", import.meta.url));
  const files = new Map(BRANDS.flatMap((id) => THEMES.map((theme) => [`brand/${id}/mark-${theme}.svg`, readFileSync(new URL(`../packages/ui/src/marks/official/${id}-${theme}.svg`, import.meta.url))])));
  assert.doesNotThrow(() => assertMarksOfficial(files));
  assert.ok(shapesOf(official.toString()).length >= 6);
  const orange = Buffer.from('<svg><path d="M0 0 L9 9"/></svg>');
  assert.throws(() => assertMarksOfficial(new Map([...files, ["brand/kridoc/mark-light.svg", orange]])), /not the official kridoc-light\.svg/);
  assert.throws(() => assertMarksOfficial(new Map()), /is not published/);
});

test("the six marks of the family are published, light and dark, each against its chosen SVG (krizaka-internal#7459)", () => {
  const six = ["agents", "folioviv", "kridoc", "krizaka", "sovkora", "verikora"];
  assert.deepEqual([...BRANDS].sort(), six);
  assert.deepEqual(Object.keys(OFFICIAL_MARKS).sort(), six);
  for (const id of six) {
    assert.deepEqual(OFFICIAL_MARKS[id], { dark: `${id}-dark.svg`, light: `${id}-light.svg` }, id);
    for (const theme of THEMES) assert.ok(brandFiles().includes(`mark-${theme}.svg`));
  }
  // Light and dark differ wherever the chosen drawings do; Kridoc's crane is the one drawn alike in both.
  for (const id of six.filter((x) => x !== "kridoc")) assert.notEqual(DECLARED_MARKS[id].light, DECLARED_MARKS[id].dark, id);
  assert.equal(DECLARED_MARKS.kridoc.light, DECLARED_MARKS.kridoc.dark);
});

test("a published mark is the declared one: changed content, or a light and dark that became identical, is refused (krizaka-internal#4592)", () => {
  const dark = Buffer.from("<svg>dark</svg>");
  const light = Buffer.from("<svg>light</svg>");
  const short = (b) => createHash("sha256").update(b).digest("hex").slice(0, 10);
  const declared = { kridoc: { light: short(light), dark: short(dark) } };
  const ok = new Map([["brand/kridoc/mark-light.svg", light], ["brand/kridoc/mark-dark.svg", dark]]);
  assert.doesNotThrow(() => assertMarksDeclared(ok, declared));
  // today's Kridoc state: both themes serve one file, matching neither declared hash
  const same = new Map([["brand/kridoc/mark-light.svg", dark], ["brand/kridoc/mark-dark.svg", dark]]);
  assert.throws(() => assertMarksDeclared(same, declared), /kridoc mark-light\.svg changed content under the declared \?v=/);
  // a changed file without a new declaration is refused, even when light and dark stay different
  const changed = new Map([...ok, ["brand/kridoc/mark-dark.svg", Buffer.from("<svg>other</svg>")]]);
  assert.throws(() => assertMarksDeclared(changed, declared), /mark-dark\.svg changed content/);
  // light and dark identical is refused unless the declaration says so
  const sameDeclared = { kridoc: { light: short(dark), dark: short(dark) } };
  assert.doesNotThrow(() => assertMarksDeclared(same, sameDeclared));
  assert.throws(() => assertMarksDeclared(same, { kridoc: { light: "aaaaaaaaaa", dark: short(dark) } }), /changed content/);
  // a brand with no declaration, and a declared mark that is not published, are refused
  assert.throws(() => assertMarksDeclared(ok, {}, ["kridoc"]), /kridoc has no declared marks/);
  assert.throws(() => assertMarksDeclared(new Map(), declared), /brand\/kridoc\/mark-light\.svg is declared but not published/);
});

test("the committed declaration names every brand and its marks", () => {
  assert.deepEqual(Object.keys(DECLARED_MARKS).sort(), [...BRANDS].sort());
  for (const themes of Object.values(DECLARED_MARKS)) assert.match(`${themes.light}${themes.dark}`, /^[0-9a-f]{20}$/);
  assert.notEqual(DECLARED_MARKS.krizaka.light, DECLARED_MARKS.krizaka.dark);
});

test("the release names no org secret it is not granted (the Bunny account key)", () => {
  const secret = ["MEDIA_ACCOUNT", "API_KEY"].join("_"); // joined so this file does not name it either
  for (const file of [".github/workflows/release.yml", "tools/export-brand.mjs"]) {
    assert.ok(!readFileSync(new URL(`../${file}`, import.meta.url), "utf8").includes(secret), `${file} names ${secret}`);
  }
});
