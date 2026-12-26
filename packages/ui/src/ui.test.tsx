import { render } from "@testing-library/react";

import {
  cx,
  FoliovivLogo,
  KridocLogo,
  KrizakaLogo,
  ProductLockup,
  ProductLogo,
  RotatingWord,
  SovkoraLogo,
  VerikoraLogo,
} from "./index";
import { KRIDOC } from "./marks/kridoc-geometry";

// The drawings themselves (each mark against its chosen SVG, light and dark, its small drawing): marks/marks.test.tsx.
describe("marks", () => {
  it.each([
    ["Krizaka", KrizakaLogo],
    ["Sovkora", SovkoraLogo],
    ["Verikora", VerikoraLogo],
    ["Folioviv", FoliovivLogo],
    ["Kridoc", KridocLogo],
  ])("%s is decorative by default and named with a title", (name, Mark) => {
    const { container, rerender } = render(<Mark />);
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
    rerender(<Mark title={name} />);
    expect(container.querySelector("svg")?.getAttribute("aria-label")).toBe(name);
    expect(container.querySelector("svg")?.getAttribute("role")).toBe("img");
  });

  it.each([KrizakaLogo, SovkoraLogo, VerikoraLogo, FoliovivLogo])("stops moving with animated={false} (%#)", (Mark) => {
    const { container } = render(<Mark animated={false} />);
    expect(container.querySelector("[class]:not(svg)")).toBeNull();
    const moving = render(<Mark />);
    expect(moving.container.querySelector("[class]:not(svg)")).not.toBeNull();
  });

  it("picks a mark by id", () => {
    const { container } = render(<ProductLogo id="sovkora" title="Sovkora" size={64} />);
    expect(container.querySelector("svg")?.getAttribute("aria-label")).toBe("Sovkora");
    // The shoulder, the ring and the head of the bird, and its eye.
    expect(container.querySelectorAll("path")).toHaveLength(3);
    expect(container.querySelectorAll("circle")).toHaveLength(1);
    const verikora = render(<ProductLogo id="verikora" title="Verikora" size={64} animated={false} />);
    expect(verikora.container.querySelector("svg")?.getAttribute("aria-label")).toBe("Verikora");
  });
});

describe("commercial names (krizaka-internal#2035)", () => {
  it("draws Kridoc's crane through ProductLogo; KridocLogo is its alias (krizaka-internal#3839, #7459)", () => {
    const { container } = render(<ProductLogo id="kridoc" size={96} animated={false} />);
    const svg = container.querySelector("svg")!;
    expect([...svg.querySelectorAll("path")].map((p) => p.getAttribute("d"))).toEqual(KRIDOC.full.layers[0].shapes.flatMap((s) => ("d" in s ? [s.d] : [])));
    expect(svg.querySelector("path")?.getAttribute("d")).toBe("M178 298 V155 A28 28 0 0 0 150 127");
    expect(svg.outerHTML).not.toContain("C178 136 162 122 140 126"); // the crane of 2026-11 is gone
    const alias = render(<KridocLogo size={96} animated={false} />).container.querySelector("svg")!;
    expect(alias.outerHTML.replaceAll(/kzmk-[\w-]+/g, "")).toBe(svg.outerHTML.replaceAll(/kzmk-[\w-]+/g, ""));
    expect(container.querySelector("[class]:not(svg)")).toBeNull();
    expect(render(<ProductLogo id="kridoc" size={96} />).container.querySelector(".kzmk-breath")).not.toBeNull();
    expect(render(<ProductLockup id="kridoc" name="Kridoc" endorsement="by Krizaka" />).container.querySelector(".kzmk-breath")).not.toBeNull();
  });

  it("never draws a product's mark with another product's geometry or a fallback (krizaka-internal#3839)", () => {
    const ids = ["krizaka", "sovkora", "verikora", "folioviv", "kridoc", "agents"] as const;
    const drawn = ids.map((id) => render(<ProductLogo id={id} size={96} animated={false} />).container.querySelector("svg")!.innerHTML.replaceAll(/kzmk-[\w-]+/g, "#"));
    expect(new Set(drawn).size).toBe(ids.length);
  });

  it("writes the lockup from data: the name read aloud, the mark decorative", () => {
    const { container } = render(<ProductLockup id="verikora" name="Verikora" endorsement="by Krizaka" animated={false} />);
    const words = (c: HTMLElement) => c.querySelector("[data-brand] > span")?.textContent;
    expect(words(container)).toBe("Verikoraby Krizaka");
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
    expect(container.firstElementChild?.getAttribute("data-brand")).toBe("verikora");
    const fr = render(<ProductLockup id="folioviv" name="Folioviv" endorsement="par Krizaka" layout="inline" size={64} />);
    expect(words(fr.container)).toBe("Foliovivpar Krizaka");
    const agents = render(<ProductLockup id="agents" name="Krizaka Agents" endorsement="by Krizaka" animated={false} />);
    expect(agents.container.firstElementChild?.getAttribute("data-brand")).toBe("agents");
  });
});

describe("motion", () => {
  it("shows the first word and hides the roll from assistive tech", () => {
    window.matchMedia = ((q: string) => ({ matches: false, media: q })) as unknown as typeof window.matchMedia;
    const { container } = render(<RotatingWord words={["love", "follow"]} />);
    // Every word shares the cell from the first paint (no layout shift); only the first is visible.
    expect(container.textContent).toBe("lovefollow");
    expect(container.querySelector("[data-active=true]")?.textContent).toBe("love");
    expect(container.firstElementChild?.getAttribute("aria-hidden")).toBe("true");
  });

  it("joins class names", () => {
    expect(cx("a", false, null, "b", undefined)).toBe("a b");
  });
});
