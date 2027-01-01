import { globSync, readFileSync } from "node:fs";

/** In px: what a size says, whatever its unit. */
const pixels = (value: string, unit: string) => Number(value) * (unit === "rem" ? 16 : 1);
const css = (file: string) => readFileSync(`src/${file}.css`, "utf8");

const FLOOR = "var(--kz-text-floor, 0px)";

/** Worn in a drawing, not in a text to read: the initials of a 20 px avatar, the mark of a map pin. */
const DRAWN = ["text-[9px]", "text-[0.55em]"];
/** The shell of an app: a site has none. */
const SHELL = ["[[data-collapsed]_&]:text-[10px]", "[[data-desktop]_&]:text-[13px]"];

/** Every class the components of the web wear that writes a size, with its variants. */
const worn = (unit: string) =>
  globSync("src/**/*.{ts,tsx}", { exclude: (path) => /native|recipes|\.test\.|\.stories\./.test(path) }).flatMap((path) => [
    ...readFileSync(path, "utf8").matchAll(new RegExp(`[^\\s"'\`]*text-\\[([\\d.]+)(${unit})\\]`, "g")),
  ]);
const raised = (name: string) => css("blocks").includes(`[class~="${name}"]`);

describe("a page that is read", () => {
  it.each(["blocks", "beta", "motion", "product-page", "story"])("%s.css writes no size under 14 px without the floor of a site", (file) => {
    const sizes = [...css(file).matchAll(/font(?:-size)?:\s*(?:italic )?(?:\d{3} )?(?:clamp\()?([\d.]+)(px|rem)/g)];
    expect(sizes.length).toBeGreaterThan(0);
    expect(sizes.filter(([, value, unit]) => pixels(value!, unit!) < 14).map(([found]) => found)).toEqual([]);
  });

  it("writes no smaller share of the text around it without the floor, but for an exponent and a mark", () => {
    const shares = ["blocks", "beta", "motion", "product-page", "story"].flatMap((file) =>
      [...css(file).matchAll(/([^{}]+)\{[^{}]*font-size:\s*0?\.\d+em/g)].map(([, selector]) => selector!.trim()),
    );
    expect(shares).toEqual([".kz-grade-out", ".kz-fnref a", ".kzs-arcade .kzs-choice-prompt::before"]);
  });

  it("raises every small utility a component of the web wears", () => {
    const small = [...worn("px|rem").filter(([, value, unit]) => pixels(value!, unit!) > 0 && pixels(value!, unit!) < 14), ...worn("em").filter(([, value]) => Number(value) < 1)];
    expect(small.length).toBeGreaterThan(0);
    const names = new Set(small.map(([name]) => name));
    expect(new Set([...names].filter((name) => !raised(name)))).toEqual(new Set([...DRAWN, ...SHELL]));
  });

  it("wins over the tokens, whichever sheet a site imports last", () => {
    expect(css("blocks")).toContain('[data-reading="site"], :root[data-reading="site"] {');
  });

  it("changes nothing for a screen that does not say it", () => {
    const floored = css("blocks").match(/var\(--kz-text-floor[^)]*\)/g)!;
    expect(new Set(floored)).toEqual(new Set([FLOOR]));
    expect(css("blocks").match(/--kz-text-floor:/g)).toHaveLength(1);
  });
});
