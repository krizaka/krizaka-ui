import { readFileSync } from "node:fs";
import { join } from "node:path";

import { render, screen } from "@testing-library/react";

import { axeViolations } from "../test/axe";
import { Facts, Page, PaperGrain, Section, SectionHeading, Ticks } from "./index";

describe("Page", () => {
  it("lays the content on the notebook's ruling (Cahier, ADR-004): Seyès squares, lines only, and the red margin", () => {
    const { container } = render(
      <>
        <Page paper="ruled" margin>a</Page>
        <Page paper="lines">b</Page>
        <Page>c</Page>
      </>,
    );
    const [ruled, lines, plain] = [...container.children] as HTMLElement[];
    expect(ruled.dataset.paper).toBe("ruled");
    expect(ruled.hasAttribute("data-margin")).toBe(true);
    expect(lines.dataset.paper).toBe("lines");
    expect(plain.dataset.paper).toBeUndefined();
    expect(plain.hasAttribute("data-margin")).toBe(false);
  });

  it("offers two more papers, dot-grid and kraft, on a page and on a section (krizaka-ui#600)", () => {
    const { container } = render(
      <>
        <Page paper="dot-grid">a</Page>
        <Section id="k" title="Kraft" paper="kraft">b</Section>
      </>,
    );
    expect((container.children[0] as HTMLElement).dataset.paper).toBe("dot-grid");
    expect(screen.getByRole("region", { name: "Kraft" }).dataset.paper).toBe("kraft");
  });

  it("draws the grain once: one hidden SVG filter with a fixed seed, no image", async () => {
    const { container } = render(<PaperGrain />);
    const svg = container.querySelector("svg") as SVGElement;
    expect(svg.getAttribute("aria-hidden")).toBe("true");
    const filter = svg.querySelector("filter") as Element;
    expect(filter.id).toBe("kz-paper-grain");
    expect(svg.querySelector("feTurbulence")?.getAttribute("seed")).toBe("7");
    expect(container.querySelector("img")).toBeNull();
    expect(await axeViolations(container)).toEqual([]);
  });

  it("the stylesheet gives every paper its ink and keeps the grain under the text", () => {
    const css = readFileSync(join(import.meta.dirname, "../blocks.css"), "utf8");
    expect(css).toContain('[data-paper="dot-grid"]');
    expect(css).toContain("var(--kz-paper-dot)");
    const kraft = css.slice(css.indexOf('[data-paper="kraft"]'));
    expect(kraft).toContain("var(--kz-paper-kraft)");
    expect(kraft).toContain("var(--kz-paper-kraft-ink)");
    expect(kraft).toContain("--kz-paper-grain-opacity");
    expect(kraft).toContain("url(#kz-paper-grain)");
  });

  it("numbers a section in the margin, as a notebook does (§ 2), instead of an uppercase overline", () => {
    render(<Section id="products" number="§ 2" title="Products" paper="lines" margin>x</Section>);
    const number = screen.getByText("§ 2");
    expect(number.className).toContain("kz-heading-number");
    expect(number.closest(".kz-heading")).toBeTruthy();
    const section = screen.getByRole("region", { name: "Products" });
    expect(section.dataset.paper).toBe("lines");
    // The margin is drawn once, on the frame — at the content's edge, not the window's.
    expect(section.hasAttribute("data-margin")).toBe(false);
    expect((section.querySelector(".kz-frame") as HTMLElement).hasAttribute("data-margin")).toBe(true);
  });

  it("frames its content, sized by data-size", () => {
    const { container } = render(<Page size="narrow" as="main">x</Page>);
    const el = container.firstElementChild as HTMLElement;
    expect(el.tagName).toBe("MAIN");
    expect(el.className).toContain("kz-frame");
    expect(el.dataset.size).toBe("narrow");
  });

  it("renders a section named by its heading, with a divider, and no axe violation", async () => {
    const { container } = render(
      <Section id="why" eyebrow="Why" title="Nothing leaves" lead="Local by default." divider>
        <p>Body</p>
      </Section>,
    );
    const section = screen.getByRole("region", { name: "Nothing leaves" });
    expect(section.hasAttribute("data-divider")).toBe(true);
    expect(section.querySelector(".kz-frame")).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Nothing leaves" }).id).toBe("why");
    expect(await axeViolations(container)).toEqual([]);
  });

  it("puts the section on the brand's backdrop", () => {
    const { container } = render(<Section backdrop={{ direction: "up" }}>x</Section>);
    const el = container.firstElementChild as HTMLElement;
    expect(el.className).toContain("kz-backdrop");
    expect(el.className).toContain("kz-section");
    expect(el.dataset.direction).toBe("up");
  });

  it("reveals a section whole, heading and content together, and only its heading with `reveal` alone", () => {
    const { rerender, container } = render(
      <Section id="how" title="How it works" reveal="section">
        <p>Three steps</p>
      </Section>,
    );
    const revealed = () => [...container.querySelectorAll("[data-reveal]")];
    expect(revealed()).toHaveLength(1);
    expect(revealed()[0]!.contains(screen.getByText("How it works"))).toBe(true);
    expect(revealed()[0]!.contains(screen.getByText("Three steps"))).toBe(true);
    expect(revealed()[0]!.tagName).not.toBe("SECTION"); // its surface and its rule stay drawn: only what it holds appears
    expect((revealed()[0] as HTMLElement).dataset.reveal).toBe("section");
    rerender(
      <Section id="how" title="How it works" reveal>
        <p>Three steps</p>
      </Section>,
    );
    expect(revealed()).toHaveLength(1);
    expect(revealed()[0]!.contains(screen.getByText("Three steps"))).toBe(false);
  });

  it("renders a heading with its actions, as an h3 and revealed", () => {
    render(<SectionHeading title="Later" level={3} reveal actions={<a href="#all">All</a>} />);
    const heading = screen.getByRole("heading", { level: 3, name: "Later" });
    expect(heading.parentElement?.hasAttribute("data-reveal")).toBe(true);
    expect(screen.getByRole("link", { name: "All" })).toBeTruthy();
  });

  it("sets the heading beside its content", async () => {
    const { container } = render(
      <Section id="limits" title="What it does not do" lead="Said before you ask." actions={<a href="#all">All limits</a>} layout="split">
        <p>It never signs for you.</p>
      </Section>,
    );
    const split = container.querySelector(".kz-section-split")!;
    const [heading, content] = [...split.children];
    expect(split.children).toHaveLength(2);
    expect(heading!.contains(screen.getByRole("heading", { level: 2, name: "What it does not do" }))).toBe(true);
    expect(content!.textContent).toBe("It never signs for you.");
    expect(screen.getByRole("region", { name: "What it does not do" })).toBeTruthy();
    const css = readFileSync(join(import.meta.dirname, "../blocks.css"), "utf8");
    expect(css).toMatch(/@media \(min-width: 64rem\) \{\s*\.kz-section-split \{ grid-template-columns: minmax\(0, 1fr\) minmax\(0, 1\.6fr\); \}/);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("splits only a section that has a title, and never by default", () => {
    const { container } = render(
      <>
        <Section layout="split">alone</Section>
        <Section id="a" title="Stacked">under</Section>
      </>,
    );
    expect(container.querySelector(".kz-section-split")).toBeNull();
  });

  it("keeps the anchor of a section without a title", () => {
    const { container } = render(
      <>
        <Section id="console">The recording</Section>
        <Section id="limits" title="Limits">Four of them</Section>
      </>,
    );
    const [bare, titled] = [...container.children] as HTMLElement[];
    expect(bare!.id).toBe("console");
    expect(bare!.hasAttribute("aria-labelledby")).toBe(false);
    // With a title, the anchor stays where it was: on the heading, once.
    expect(titled!.id).toBe("");
    expect(screen.getByRole("heading", { name: "Limits" }).id).toBe("limits");
  });

  it("reads backticks as code and lists facts", async () => {
    const { container } = render(
      <div>
        <p>
          <Ticks>{"A `requestId` everywhere"}</Ticks>
        </p>
        <Facts aria-label="Status" items={[{ label: "npm 2.5", tone: "ok", href: "https://npmjs.com" }, { label: "wip", tone: "wip" }]} />
      </div>,
    );
    expect(container.querySelector("code")?.textContent).toBe("requestId");
    expect(screen.getByRole("link", { name: /npm 2.5/ }).getAttribute("target")).toBe("_blank");
    expect(container.querySelector('[data-tone="wip"]')).toBeTruthy();
    expect(await axeViolations(container)).toEqual([]);
  });
  describe("a measured fact", () => {
    it("shows value, unit, date and a source link", async () => {
      const { container } = render(
        <Facts
          aria-label="Measures"
          items={[{ label: "Uptime", measure: { value: "99.95", unit: "%", measuredAt: "2026-11-03", measuredLabel: "Measured", source: { label: "Status page", href: "https://status.example.com" } } }]}
        />,
      );
      expect(screen.getByText("99.95 %")).toBeTruthy();
      expect(container.querySelector("time")?.getAttribute("datetime")).toBe("2026-11-03");
      expect(container.textContent).toContain("Measured 2026-11-03");
      const link = screen.getByRole("link", { name: "Status page" });
      expect(link.getAttribute("href")).toBe("https://status.example.com");
      expect(link.getAttribute("target")).toBe("_blank");
      expect(await axeViolations(container)).toEqual([]);
    });

    it("shows a source without a link as plain text", () => {
      render(<Facts items={[{ label: "Size", measure: { value: 12, unit: "kB", measuredAt: "2026-11-03", source: { label: "size-limit run" } } }]} />);
      expect(screen.getByText("size-limit run")).toBeTruthy();
      expect(screen.queryByRole("link")).toBeNull();
    });

    it("refuses a value without a measurement date", () => {
      const spy = vi.spyOn(console, "error").mockImplementation(() => {});
      const bad = { label: "Uptime", measure: { value: "99.95", measuredAt: "" } };
      expect(() => render(<Facts items={[bad]} />)).toThrow(/measuredAt/);
      expect(() => render(<Facts items={[{ label: "x", measure: { value: 1, measuredAt: "yesterday" } }]} />)).toThrow(/measuredAt/);
      spy.mockRestore();
    });
  });
});
