import { readdirSync,readFileSync } from "node:fs";
import { join, resolve } from "node:path";

import { render } from "@testing-library/react";

import { focusStyle, PausableLoop } from "./loop-index";

describe("PausableLoop focus", () => {
  it("frames the excerpt it enlarges on a phone: its centre and zoom as CSS variables", () => {
    const { container } = render(<PausableLoop sources={{ mp4: "/a.mp4" }} poster="/a.jpg" focus={{ x: 0.25, y: 0.5, zoom: 2 }} />);
    const frame = container.querySelector<HTMLElement>("[data-focus]");
    expect(frame?.style.getPropertyValue("--kz-loop-x")).toBe("25%");
    expect(frame?.style.getPropertyValue("--kz-loop-y")).toBe("50%");
    expect(frame?.style.getPropertyValue("--kz-loop-zoom")).toBe("2");
  });

  it("keeps the excerpt inside the frame and the zoom between 1 and 4", () => {
    expect(focusStyle({ x: -1, y: 3, zoom: 9 })).toEqual({ "--kz-loop-x": "0%", "--kz-loop-y": "100%", "--kz-loop-zoom": "4" });
    expect(focusStyle({ x: Number.NaN, y: 0.5, zoom: 0 })).toMatchObject({ "--kz-loop-x": "0%", "--kz-loop-zoom": "1" });
  });

  it("draws no focus frame without a focus", () => {
    const { container } = render(<PausableLoop sources={{ mp4: "/a.mp4" }} poster="/a.jpg" />);
    expect(container.querySelector("[data-focus]")).toBeNull();
  });
});

describe("PausableLoop pause control", () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockReturnValue({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn(), addListener: vi.fn(), removeListener: vi.fn() }) as never;
  });
  const button = (c: HTMLElement) => c.querySelector("button")!;

  it("sits at the top end by default and at the bottom end when asked", () => {
    const top = render(<PausableLoop sources={{ mp4: "/a.mp4" }} poster="/a.jpg" />);
    expect(button(top.container).className).toMatch(/\btop-3\b/);
    top.unmount();
    const bottom = render(<PausableLoop sources={{ mp4: "/a.mp4" }} poster="/a.jpg" control="bottom-end" />);
    expect(button(bottom.container).className).toMatch(/\bbottom-3\b/);
    expect(button(bottom.container).className).not.toMatch(/\btop-/);
  });

  it("is a 44 px target, its focus ring kept inside the frame (12 px inset)", () => {
    const { container } = render(<PausableLoop sources={{ mp4: "/a.mp4" }} poster="/a.jpg" />);
    const cls = button(container).className;
    expect(cls).toMatch(/\bsize-11\b/);
    expect(cls).toMatch(/\bright-3\b/);
    expect(cls).not.toMatch(/\b(h|w)-9\b/);
  });

  it("points to the heading that names its clip", () => {
    const { container } = render(<PausableLoop sources={{ mp4: "/a.mp4" }} poster="/a.jpg" describedBy="kz-scene-x" />);
    expect(button(container).getAttribute("aria-describedby")).toBe("kz-scene-x");
  });
});

describe("PausableLoop sources", () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockReturnValue({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn(), addListener: vi.fn(), removeListener: vi.fn() }) as never;
    Object.defineProperty(HTMLMediaElement.prototype, "play", { configurable: true, value: vi.fn(() => Promise.resolve()) });
    Object.defineProperty(HTMLMediaElement.prototype, "pause", { configurable: true, value: vi.fn() });
  });

  it("plays the new clip when its sources change: a new <video>, since a browser keeps the first <source> it loaded", () => {
    const { container, rerender } = render(<PausableLoop sources={{ webm: "/dark.webm", mp4: "/dark.mp4" }} poster="/a.jpg" />);
    const first = container.querySelector("video");
    expect(first?.querySelector("source")?.getAttribute("src")).toBe("/dark.webm");
    rerender(<PausableLoop sources={{ webm: "/light.webm", mp4: "/light.mp4" }} poster="/a.jpg" />);
    const next = container.querySelector("video");
    expect(next).not.toBe(first);
    expect([...next!.querySelectorAll("source")].map((s) => s.getAttribute("src"))).toEqual(["/light.webm", "/light.mp4"]);
  });

  it("keeps the same <video> when the sources are unchanged", () => {
    const { container, rerender } = render(<PausableLoop sources={{ mp4: "/a.mp4" }} poster="/a.jpg" />);
    const first = container.querySelector("video");
    rerender(<PausableLoop sources={{ mp4: "/a.mp4" }} poster="/b.jpg" />);
    expect(container.querySelector("video")).toBe(first);
  });
});

describe("every <video> with <source> children", () => {
  const SRC = resolve(import.meta.dirname, "..");
  const files = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : /\.tsx$/.test(e.name) && !/\.(test|stories)\.tsx$/.test(e.name) ? [join(dir, e.name)] : []));

  it("is keyed on its sources, so a changed clip is loaded", () => {
    const unkeyed = files(SRC).flatMap((f) =>
      [...readFileSync(f, "utf8").matchAll(/<video\b([\s\S]*?)>\s*\{[^}]*<source/g)].filter((m) => !/\bkey=\{[^}]*(webm|mp4|src)/.test(m[1]!)).map(() => f.slice(SRC.length)),
    );
    expect(unkeyed).toEqual([]);
  });
});
