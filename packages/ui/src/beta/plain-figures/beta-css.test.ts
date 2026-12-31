import { readFileSync } from "node:fs";

const css = readFileSync("src/beta.css", "utf8").replaceAll(/\/\*[\s\S]*?\*\//g, "");
const reduced = css.slice(css.lastIndexOf("@media (prefers-reduced-motion: reduce)"));

describe("beta.css under reduced motion", () => {
  // `:is(*, *::before)` keeps `*` only: a pseudo-element inside `:is()` matches nothing, and what it draws would keep moving.
  it("no selector hides a pseudo-element inside :is()", () => {
    expect(css.match(/:is\([^)]*::[^)]*\)/g)).toBeNull();
  });

  it("every block stops, with what it draws before and after its elements", () => {
    const moving = [...css.matchAll(/^\.(kz-(?:journey|reading|answer|lane|line|struck|decision|notices|place-map|pair|settings))\b/gm)].map(([, block]) => block!);
    expect(new Set(moving).size).toBeGreaterThan(9);
    for (const what of ["*", "*::before", "*::after"]) {
      const [, blocks] = reduced.split("\n").map((line) => /^ {2}:is\((.+)\) (\S+),$/.exec(line)).find((found) => found?.[2] === what)!;
      for (const block of new Set(moving)) {
        expect(blocks).toContain(`.${block}`);
      }
    }
  });
});

describe("what travels between the places", () => {
  // WCAG 2.2.2: what moves by itself for more than five seconds needs a pause button, and this figure has none.
  it("goes once and rests in under five seconds", () => {
    const seconds = (value: string) => Number.parseFloat(value);
    const [, rest, restDelay, travel] = /animation: kz-place-rest ([\d.]+s) ([\d.]+s) backwards, kz-travel ([\d.]+s) linear;/.exec(css)!;
    const [, lastRest, lastTravel] = /animation-delay: ([\d.]+s), ([\d.]+s);/.exec(css)!;
    expect(seconds(restDelay!)).toBe(seconds(travel!));
    expect(seconds(lastRest!)).toBeCloseTo(seconds(lastTravel!) + seconds(travel!));
    expect(seconds(lastRest!) + seconds(rest!)).toBeLessThan(5);
  });
});
