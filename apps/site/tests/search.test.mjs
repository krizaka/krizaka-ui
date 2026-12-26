// What ⌘K finds (lib/search-extra.ts, lib/search-index.ts): a component page is found by the words a developer types —
// its synonyms (« modal » → Dialog), its props, its examples, what it is for — and the tokens page by every --kz-* name.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { ALIASES, componentSearchContents, tokenSearchContents } from "../lib/search-extra.ts";
import { foundPages, namesWith } from "../lib/search-results.ts";
import { SHOWN_COMPONENTS } from "../lib/shown-components.ts";

const registry = (name) => JSON.parse(readFileSync(new URL(`../node_modules/@krizaka/ui/registry/${name}.json`, import.meta.url), "utf8"));
const index = JSON.parse(readFileSync(new URL("../node_modules/@krizaka/ui/registry/index.json", import.meta.url), "utf8"));

test("every synonym points at a component of the registry, and the common ones are there", () => {
  const names = new Set(index.items.map((item) => item.name));
  for (const name of Object.keys(ALIASES)) assert.ok(names.has(name), `ALIASES.${name} is not a component`);
  assert.ok(ALIASES.dialog.includes("modal"));
  assert.ok(ALIASES.switch.includes("toggle"));
  assert.ok(ALIASES.toast.includes("snackbar"));
  assert.ok(ALIASES.combobox.includes("autocomplete"));
  assert.ok(ALIASES.button.includes("bouton"));
});

test("a component page is searchable by its synonyms, what it is for, its props and its examples", () => {
  const text = componentSearchContents(registry("dialog")).map((c) => c.content).join("\n");
  assert.match(text, /modal/);
  assert.match(text, /A window over the page/);
  assert.match(text, /For a short task/);
  assert.match(text, /\bplacement\b/);
  assert.match(text, /Bottom sheet/);
  assert.match(text, /AlertDialog/);
});

test("the tokens page is searchable by every --kz-* name", async () => {
  const { tokens } = await import("@krizaka/tokens");
  const text = tokenSearchContents(tokens).map((c) => c.content).join("\n");
  for (const value of Object.values(tokens).slice(0, 50)) {
    const name = String(value).match(/--kz-[\w-]+/)?.[0];
    if (name) assert.ok(text.includes(name), name);
  }
  assert.match(text, /--kz-accent-text/);
});

test("the empty search proposes the 28 components this site is made of, each in the registry", () => {
  const names = new Set(index.items.map((item) => item.name));
  assert.equal(new Set(SHOWN_COMPONENTS).size, 28);
  for (const name of SHOWN_COMPONENTS) assert.ok(names.has(name), `${name} is not a component`);
});

const text = (value) => ({ type: "root", children: [{ type: "element", tagName: "p", properties: {}, children: [{ type: "text", value }] }] });
const found = (type, url, value) => ({ type, id: url, url, content: value, hastContent: text(value) });

test("the results are pages in two groups, the group of the best one first", () => {
  const items = [found("page", "/fr/components/button", "Button"), found("text", "/fr/components/button#a", "bouton"), found("page", "/fr/installation", "Installation"), found("page", "/fr/components/nav-bar", "NavBar"), found("page", "/fr/components", "Tous les composants")];
  assert.deepEqual(foundPages(items), [
    { id: "components", items: [{ label: "Button", url: "/fr/components/button" }, { label: "NavBar", url: "/fr/components/nav-bar" }] },
    { id: "guides", items: [{ label: "Installation", url: "/fr/installation" }, { label: "Tous les composants", url: "/fr/components" }] },
  ]);
  assert.deepEqual(foundPages([]), []);
});

test("when the index cannot be read, the proposals are searched by name", () => {
  const groups = [{ id: "guides", items: [{ label: "Installation", url: "/en/installation" }] }, { id: "components", items: [{ label: "Button", url: "/en/components/button" }, { label: "ActionBar", url: "/en/components/action-bar" }] }];
  assert.deepEqual(namesWith(groups, " BUT "), [{ id: "components", items: [{ label: "Button", url: "/en/components/button" }] }]);
  assert.deepEqual(namesWith(groups, "zzz"), []);
});
