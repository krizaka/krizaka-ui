// The six marks of the 2026-12 family (krizaka-internal#7459), drawn by ProductLogo: each one is its chosen SVG — the
// files of `official/`, copied from the founder's set (krizaka-internal#3845) — in light and in dark, and its small
// drawing below 32 px. The comparison reads both SVGs the same way: every shape in order, its geometry, its paint, its
// stroke, the transforms and the cut (mask) above it.
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";

import { type MarkId, ProductLogo } from "./ProductLogo";

const IDS = ["krizaka", "kridoc", "agents", "verikora", "folioviv", "sovkora"] as const satisfies readonly MarkId[];
const THEMES = ["light", "dark"] as const;
const CASES = IDS.flatMap((id) => THEMES.map((theme) => [id, theme] as const));

const parse = (svg: string) => new DOMParser().parseFromString(svg, "image/svg+xml").documentElement;
const official = (file: string) => parse(readFileSync(join(import.meta.dirname, "official", `${file}.svg`), "utf8"));
const drawn = (element: React.ReactElement) => parse(renderToStaticMarkup(element));

/** `#fff` and `#FFFFFF` are one colour. */
function colour(value: string | null): string {
  const c = (value ?? "none").toLowerCase();
  return /^#[0-9a-f]{3}$/.test(c) ? `#${[...c.slice(1)].map((x) => x + x).join("")}` : c;
}

/** The transforms from the root down to the shape, and the cuts (masks) on the way. */
function above(shape: Element, masks: Map<string, Element>) {
  const transforms: string[] = [];
  const cuts: string[] = [];
  for (let node: Element | null = shape; node && node.tagName !== "svg"; node = node.parentElement) {
    const transform = node.getAttribute("transform");
    if (transform) {
      transforms.unshift(transform);
    }
    const mask = masks.get(node.getAttribute("mask")?.slice(5, -1) ?? "");
    if (mask) {
      const cut = mask.querySelector("path");
      cuts.unshift([cut?.getAttribute("d"), Number(cut?.getAttribute("stroke-width")), ...["x", "y", "width", "height"].map((k) => Number(mask.getAttribute(k) ?? 0))].join(" "));
    }
  }
  return { transforms, cuts };
}

/** What a drawing is made of, in order (a stroke-only line has no area: its fill is « none » in both files). */
function drawingOf(svg: Element) {
  const masks = new Map([...svg.querySelectorAll("mask")].map((m) => [m.id, m] as const));
  return {
    viewBox: svg.getAttribute("viewBox"),
    shapes: [...svg.querySelectorAll("path, circle")]
      .filter((s) => !s.closest("mask"))
      .map((s) => ({
        shape: s.tagName === "path" ? s.getAttribute("d") : ["cx", "cy", "r"].map((k) => Number(s.getAttribute(k))).join(" "),
        fill: colour(s.getAttribute("fill")),
        stroke: colour(s.getAttribute("stroke")),
        width: s.getAttribute("stroke") ? Number(s.getAttribute("stroke-width") ?? 1) : 0,
        cap: s.getAttribute("stroke-linecap") ?? "butt",
        join: s.getAttribute("stroke-linejoin") ?? "miter",
        ...above(s, masks),
      })),
  };
}

/** The instance's own ids (React's `useId`) out of a snapshot. */
const stable = (svg: string) => svg.replaceAll(/kzmk-[\w-]+?(?=[")])/g, "kzmk-id");

describe("the six marks of the 2026-12 family (krizaka-internal#7459)", () => {
  it.each(CASES)("draws %s in %s: the shapes and colours of its chosen SVG (snapshot)", async (id, theme) => {
    const svg = drawn(<ProductLogo id={id} theme={theme} size={96} animated={false} />);
    expect(drawingOf(svg)).toEqual(drawingOf(official(`${id}-${theme}`)));
    await expect(stable(svg.outerHTML)).toMatchFileSnapshot(`./__snapshots__/${id}-${theme}.svg`);
  });

  it.each(CASES)("draws %s at 16 px with its small drawing, in %s", (id, theme) => {
    const small = drawingOf(official(`${id}-small-${theme}`));
    expect(drawingOf(drawn(<ProductLogo id={id} theme={theme} size={16} animated={false} />))).toEqual(small);
    expect(drawingOf(drawn(<ProductLogo id={id} theme={theme} size={24} animated={false} />))).toEqual(small);
    // From 32 px the full drawing (the sheet: 16 and 24 small, 32 and 64 full).
    expect(drawingOf(drawn(<ProductLogo id={id} theme={theme} size={32} animated={false} />))).toEqual(drawingOf(official(`${id}-${theme}`)));
  });

  it("follows the host's theme when none is pinned: the light colour, then light-dark() for the page's color-scheme", () => {
    const krizaka = renderToStaticMarkup(<ProductLogo id="krizaka" animated={false} />);
    expect(krizaka).toContain('fill="#192649"');
    expect(krizaka).toContain("fill:light-dark(#192649, #5679b4)");
    expect(krizaka).toContain("fill:light-dark(#b7343a, #e3605f)");
    const agents = renderToStaticMarkup(<ProductLogo id="agents" animated={false} />);
    expect(agents).toContain("stroke:light-dark(#8c6e21, #c9a24a)");
    expect(agents).toContain("fill:light-dark(#ffffff, #151b18)");
    // Kridoc's crane is one colour set in both themes: nothing to switch.
    expect(renderToStaticMarkup(<ProductLogo id="kridoc" animated={false} />)).not.toContain("light-dark(");
  });

  it("is decorative by default and an image named by its title", () => {
    const { container, rerender } = render(<ProductLogo id="agents" />);
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
    rerender(<ProductLogo id="agents" title="Krizaka Agents" />);
    expect(container.querySelector("svg")?.getAttribute("role")).toBe("img");
    expect(container.querySelector("svg")?.getAttribute("aria-label")).toBe("Krizaka Agents");
  });

  it("gives every instance its own cut: two Agents marks never share a mask id", () => {
    const { container } = render(
      <>
        <ProductLogo id="agents" />
        <ProductLogo id="agents" />
        <ProductLogo id="verikora" />
      </>,
    );
    const ids = [...container.querySelectorAll("mask")].map((m) => m.id);
    expect(ids).toHaveLength(3);
    expect(new Set(ids).size).toBe(3);
    for (const group of container.querySelectorAll("[mask]")) {
      expect(ids).toContain(group.getAttribute("mask")?.slice(5, -1));
    }
  });

  it("breathes when animated, still under reduced motion, and has no motion at all with animated={false}", () => {
    const moving = renderToStaticMarkup(<ProductLogo id="sovkora" />);
    expect(moving).toContain('class="kzmk-breath"');
    expect(moving).toContain("@media (prefers-reduced-motion: reduce)");
    const { container } = render(<ProductLogo id="sovkora" animated={false} />);
    expect(container.querySelector("style, [class]:not(svg)")).toBeNull();
  });

  it("never draws one id with another's drawing", () => {
    const shapes = IDS.map((id) => JSON.stringify(drawingOf(drawn(<ProductLogo id={id} theme="light" size={96} animated={false} />)).shapes));
    expect(new Set(shapes).size).toBe(IDS.length);
  });
});
