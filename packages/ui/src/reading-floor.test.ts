import { globSync, readFileSync } from "node:fs";

/** In px: what a size says, whatever its unit. */
const pixels = (value: string, unit: string) => Number(value) * (unit === "rem" ? 16 : 1);
const css = (file: string) => readFileSync(`src/${file}.css`, "utf8");

/** The initials of a 20 px avatar: a drawing in a disc, not a text to read. */
const DRAWN = ["[class~=\"text-[9px]\"]"];

describe("a page that is read", () => {
  it.each(["blocks", "beta", "motion", "product-page"])("%s.css writes no size under 14 px without the floor of a site", (file) => {
    const sizes = [...css(file).matchAll(/font(?:-size)?:\s*(?:italic )?(?:\d{3} )?([\d.]+)(px|rem)/g)];
    expect(sizes.length).toBeGreaterThan(0);
    expect(sizes.filter(([, value, unit]) => pixels(value!, unit!) < 14).map(([found]) => found)).toEqual([]);
  });

  it("writes no smaller share of the text around it without the floor, but for an exponent", () => {
    const shares = [...css("blocks").matchAll(/([^{}]+)\{[^{}]*font-size:\s*0?\.\d+em/g)].map(([, selector]) => selector!.trim());
    expect(shares).toEqual([".kz-grade-out", ".kz-fnref a"]);
  });

  it("raises every small utility a component of the web wears", () => {
    const rule = css("blocks").match(/\[data-reading="site"\] :is\(([^{]*)\) \{ font-size: 14px; \}/)![1]!;
    const worn = globSync("src/**/*.{ts,tsx}", { exclude: (path) => /native|recipes|\.test\.|\.stories\./.test(path) })
      .flatMap((path) => [...readFileSync(path, "utf8").matchAll(/text-\[([\d.]+)(px|rem)\]/g)])
      .filter(([, value, unit]) => pixels(value!, unit!) > 0 && pixels(value!, unit!) < 14)
      .map(([name]) => `[class~="${name}"]`);
    expect(worn.length).toBeGreaterThan(0);
    expect([...new Set(worn)].filter((name) => !rule.includes(name))).toEqual(DRAWN);
  });

  it("changes nothing for a screen that does not say it", () => {
    const floored = css("blocks").match(/var\(--kz-text-floor[^)]*\)/g)!;
    expect(new Set(floored)).toEqual(new Set(["var(--kz-text-floor, 0px)"]));
    expect(css("blocks").match(/--kz-text-floor:/g)).toHaveLength(1);
  });
});
