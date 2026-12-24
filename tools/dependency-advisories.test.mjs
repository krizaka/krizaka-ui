// node --test tools/ — no locked version falls in the range of a published advisory (Dependabot alerts of krizaka-ui),
// and what a major bump of the patched package could change still works: the e-mail text and the SVG selectors.
import assert from "node:assert/strict";
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";

const root = join(import.meta.dirname, "..");
const lock = readFileSync(join(root, "pnpm-lock.yaml"), "utf8");

const parse = (version) => version.split("-")[0].split(".").map(Number);
const compare = (a, b) => {
  const [left, right] = [parse(a), parse(b)];
  return left.reduce((diff, part, i) => diff || part - right[i], 0);
};

/** Every version of `name` the lock resolves (the keys of its `packages:` section). */
const locked = (name) => {
  const section = lock.slice(lock.indexOf("\npackages:\n"), lock.indexOf("\nsnapshots:\n"));
  const key = new RegExp(`^  '?${name.replace("/", "\\/")}@(\\d[^':\\s(]*)'?:$`, "gm");
  return [...section.matchAll(key)].map((match) => match[1]);
};

/** A locked version is inside a vulnerable range [from, below). */
const inRange = (version, from, below) => compare(version, from) >= 0 && compare(version, below) < 0;

const noneIn = (name, ranges) => {
  const versions = locked(name);
  assert.ok(versions.length > 0, `${name} is locked`);
  for (const version of versions) {
    for (const [from, below] of ranges) {
      assert.ok(!inRange(version, from, below), `${name}@${version} is in [${from}, ${below})`);
    }
  }
};

/** A require() that sees what `from` sees in pnpm's layout (its real folder, next to its own dependencies). */
const requireFrom = (from) => createRequire(join(realpathSync(join(root, from)), "package.json"));

/** The version of `name` as `req` resolves it: the package.json above its entry point. */
const versionOf = (req, name) => {
  let dir = dirname(req.resolve(name));
  while (!existsSync(join(dir, "package.json")) || JSON.parse(readFileSync(join(dir, "package.json"), "utf8")).name !== name) {
    dir = dirname(dir);
  }
  return JSON.parse(readFileSync(join(dir, "package.json"), "utf8")).version;
};

describe("dependency advisories", () => {
  it("no css-what below 8.1.0 is locked", () => {
    noneIn("css-what", [["0.0.0", "8.1.0"]]);
  });
  it("no axios from 1.7.6 to below 1.22.0 is locked", () => {
    noneIn("axios", [["1.7.6", "1.22.0"]]);
  });
  it("no semver below 5.7.3, 6.3.2 or 7.8.6 is locked", () => {
    noneIn("semver", [["0.0.0", "5.7.3"], ["6.0.0", "6.3.2"], ["7.0.0", "7.8.6"]]);
  });
  it("no domutils below 4.1.0 is locked", () => {
    noneIn("domutils", [["0.0.0", "4.1.0"]]);
  });

  it("css-select under react-native-svg runs with css-what 8.1.0", () => {
    const fromSvg = requireFrom("packages/ui/node_modules/react-native-svg");
    const select = createRequire(fromSvg.resolve("css-select"));
    assert.ok(compare(versionOf(select, "css-what"), "8.1.0") >= 0);
    const { parseDocument } = select("htmlparser2");
    const dom = parseDocument('<svg><rect id="r1" fill="red"/><g><rect fill="blue"/></g></svg>');
    const matches = fromSvg("css-select").selectAll('svg > rect[fill="red"], g :not([id^=r])', dom);
    assert.deepEqual(matches.map((node) => node.attribs.fill), ["red", "blue"]);
  });

  it("an e-mail still renders to text through html-to-text with domutils 4.1.0 or later", () => {
    const fromRender = requireFrom("packages/email/node_modules/@react-email/render");
    assert.ok(compare(versionOf(createRequire(fromRender.resolve("htmlparser2")), "domutils"), "4.1.0") >= 0);
    const { convert } = fromRender("html-to-text");
    const html = '<table><tr><td><h1>Bonjour</h1><p>Un <a href="https://krizaka.com/x">lien</a></p></td></tr></table>';
    const text = convert(html, { wordwrap: false });
    assert.match(text, /BONJOUR/);
    assert.match(text, /Un lien \[https:\/\/krizaka\.com\/x\]/);
  });
});
