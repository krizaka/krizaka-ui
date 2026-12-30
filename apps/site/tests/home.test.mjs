// The home of ui.krizaka.com, from its sources: its figures, its words and its install lines. What a browser sees of it is
// tests/export/home.test.mjs.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { homePackages, PACKAGES } from "../lib/home-packages.ts";
import { NATIVE_INSTALL, WEB_INSTALL, WEB_STYLESHEET } from "../lib/install.ts";
import { SHOWN_COMPONENTS } from "../lib/shown-components.ts";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const json = (file) => JSON.parse(read(file));
const words = { en: json("messages/en.json").home, fr: json("messages/fr.json").home };
const workspace = fileURLToPath(new URL("../../../packages", import.meta.url));

test("the versions and the count come from the code", () => {
  const packages = homePackages(workspace);
  assert.equal(packages.length, 12);
  for (const { id, name, version } of packages) {
    const manifest = json(`../../packages/${id}/package.json`);
    assert.deepEqual([name, version], [`@krizaka/${id}`, manifest.version]);
    assert.notEqual(manifest.private, true, `${name} is on npm`);
  }
  const home = read("app/components/home/Home.tsx");
  assert.match(home, /format\(row, \{ count: SHOWN_COMPONENTS\.length \}\)/);
  assert.match(home, /format\(words\.packages\.version, \{ version: one\.version \}\)/);
  for (const locale of ["en", "fr"]) {
    assert.match(words[locale].limits.rows[0], /\{count\}/, locale);
    assert.doesNotMatch(JSON.stringify(words[locale]), /\d+\.\d+|\b28\b|Apache/, `${locale}: no figure and no licence is typed`);
  }
});

test("the shown components are in the registry, once each", () => {
  const names = new Set(json("node_modules/@krizaka/ui/registry/index.json").items.map((item) => item.name));
  assert.deepEqual(SHOWN_COMPONENTS.filter((name) => !names.has(name)), [], "not in the registry");
  assert.deepEqual(SHOWN_COMPONENTS.filter((name, at) => SHOWN_COMPONENTS.indexOf(name) !== at), [], "listed twice");
});

test("the install lines name every package the guide asks for", () => {
  const npmPackages = (lines) => lines.split("\n").filter((line) => line.startsWith("npm install ")).flatMap((line) => line.split(" ").slice(2));
  assert.deepEqual(npmPackages(WEB_INSTALL), ["@krizaka/ui", "@krizaka/tailwind", "@krizaka/tokens", "tailwindcss"]);
  assert.deepEqual(npmPackages(NATIVE_INSTALL), ["@krizaka/ui", "@krizaka/tokens"]);
  const guide = read("content/docs/installation.mdx");
  for (const line of [WEB_INSTALL, NATIVE_INSTALL, WEB_STYLESHEET.code]) assert.ok(guide.includes(line), `the guide has: ${line}`);
  assert.ok(guide.includes(`title="${WEB_STYLESHEET.file}"`));
});

test("every package of the home has its words in both languages, and a page of the site", () => {
  for (const locale of ["en", "fr"]) assert.deepEqual(Object.keys(words[locale].packages.rows), PACKAGES.map((one) => one.id), locale);
  for (const { path } of PACKAGES) assert.match(path, /^\/(?:components|foundations|packages)/);
});
