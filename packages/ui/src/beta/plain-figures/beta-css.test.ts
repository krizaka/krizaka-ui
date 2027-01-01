import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const css = readFileSync("src/beta.css", "utf8").replaceAll(/\/\*[\s\S]*?\*\//g, "");
const reduced = css.slice(css.lastIndexOf("@media (prefers-reduced-motion: reduce)"));

describe("beta.css under reduced motion", () => {
  // `:is(*, *::before)` keeps `*` only: a pseudo-element inside `:is()` matches nothing, and what it draws would keep moving.
  it("no selector hides a pseudo-element inside :is()", () => {
    expect(css.match(/:is\([^)]*::[^)]*\)/g)).toBeNull();
  });

  it("every block stops, with what it draws before and after its elements", () => {
    const moving = [...css.matchAll(/^\.(kz-(?:journey|answer|lane|trail|struck|decide|notices|place-map|pair|settings|booking|where|board|checks|ticket|exchanges))\b/gm)].map(([, block]) => block!);
    expect(new Set(moving).size).toBeGreaterThan(14);
    for (const what of ["*", "*::before", "*::after"]) {
      const [, blocks] = reduced.split("\n").map((line) => /^ {2}:is\((.+)\) (\S+),$/.exec(line)).find((found) => found?.[2] === what)!;
      for (const block of new Set(moving)) {
        expect(blocks).toContain(`.${block}`);
      }
    }
  });
});

describe("the train between the places", () => {
  // WCAG 2.2.2: what moves by itself for more than five seconds needs a pause button, and this figure has none.
  it("goes once and rests in under five seconds", () => {
    const [, seconds, rest] = /animation: kz-place-train ([\d.]+)s ([^;]+);/.exec(css)!;
    expect(Number(seconds)).toBeLessThan(5);
    expect(rest).not.toContain("infinite");
  });
});

describe("beta.css beside the stable blocks", () => {
  /** Every file of the package that is not a trial: its sheets, its components, its examples. */
  const stable = ["src", "registry/examples"]
    .flatMap((root) => readdirSync(root, { recursive: true, encoding: "utf8" }).map((file) => join(root, file)))
    .filter((file) => /\.(css|tsx?)$/.test(file) && !file.endsWith(".d.ts") && !/[\\/]beta([\\/]|\.css$)/.test(file))
    .map((file) => readFileSync(file, "utf8"))
    .join("\n");
  const taken = new Set([...stable.matchAll(/(?<![\w-])(?:kz-|--)[a-z0-9-]+/g)].map(([name]) => name));

  /** The tokens a night picture sets on its own frame, on purpose: it keeps its colours in both themes. */
  const night = ["border-strong", "surface-0", "surface-3"].map((token) => `--kz-${token}`);

  /** given-received draws the findings with the stable `FindingCard`, and only takes the frame off inside its own sheet. */
  const reused = "kz-pp-finding";

  it("no class, no animation and no custom property takes the name of a stable one", () => {
    const names = [...css.matchAll(/(?:\.|@keyframes )(kz-[a-z0-9-]+)|(?<![\w-])(--[a-z0-9-]+)\s*:/g)].map(([, name, property]) => name ?? property!);
    expect(taken.has("kz-block-card")).toBe(true);
    expect(css.match(/^.*\.kz-pp-finding.*$/gm)?.every((line) => line.startsWith(".kz-pair-received "))).toBe(true);
    expect([...new Set(names)].filter((name) => taken.has(name) && name !== reused).sort((a, b) => a.localeCompare(b))).toEqual([...night].sort((a, b) => a.localeCompare(b)));
  });
});
