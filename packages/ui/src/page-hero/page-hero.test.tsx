import { readFileSync } from "node:fs";
import { join } from "node:path";

import { render, screen } from "@testing-library/react";
import type * as React from "react";

import { axeViolations } from "../test/axe";
import { PageHero } from "./index";

const RouterLink = ({ href, ...props }: { href: string; className?: string; children?: React.ReactNode }) => <a data-router="" href={href} {...props} />;

const css = readFileSync(join(import.meta.dirname, "../blocks.css"), "utf8");
const follows = (before: Element, after: Element) => Boolean(before.compareDocumentPosition(after) & Node.DOCUMENT_POSITION_FOLLOWING);
/** The text of every `@media (<query>)` block of the style sheet, joined. */
const mediaBlocks = (query: string) =>
  css
    .split("\n@media ")
    .filter((block) => block.startsWith(`(${query}) {`))
    .map((block) => block.slice(0, block.indexOf("\n}")))
    .join("\n");

describe("PageHero", () => {
  it("renders the h1, the back link through the router, the lead and the aside, with no axe violation", async () => {
    const { container } = render(
      <PageHero title="Krizaka Java" eyebrow="Building block" lead="The foundation." back={{ href: "/open-source", label: "Open source" }} linkAs={RouterLink} aside={<span>bird</span>}>
        <p>facts</p>
      </PageHero>,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Krizaka Java" })).toBeTruthy();
    const back = screen.getByRole("link", { name: /Open source/ });
    expect(back.hasAttribute("data-router")).toBe(true);
    expect(container.querySelector(".kz-hero-aside")?.textContent).toBe("bird");
    expect(container.firstElementChild?.tagName).toBe("HEADER");
    expect(await axeViolations(container)).toEqual([]);
  });

  it("can stand without a backdrop, centred", () => {
    const { container } = render(<PageHero title="Hub" backdrop="none" align="center" aside={<span>x</span>} />);
    const el = container.firstElementChild as HTMLElement;
    expect(el.className).not.toContain("kz-backdrop");
    expect(el.dataset.align).toBe("center");
    expect(container.querySelector(".kz-hero-aside")).toBeNull();
  });

  it("puts the aside after the words when asked", async () => {
    const { container } = render(
      <PageHero title="Ask your documents" lead="Every answer quotes its source." asideOn="after" backdrop="none" aside={<span>picture</span>}>
        <a href="#contact">Contact us</a>
      </PageHero>,
    );
    const hero = container.querySelector<HTMLElement>(".kz-hero")!;
    const aside = container.querySelector(".kz-hero-aside")!;
    for (const words of [screen.getByRole("heading", { level: 1 }), screen.getByText("Every answer quotes its source."), screen.getByRole("link", { name: "Contact us" })]) {
      expect(follows(words, aside)).toBe(true);
    }
    // The picture keeps that place on a phone: the rule that lifts it above the title is undone for this hero alone.
    expect(hero.dataset.asideOn).toBe("after");
    expect(css).toContain('.kz-hero[data-aside-on="after"] .kz-hero-aside { order: 0; }');
    expect(await axeViolations(container)).toEqual([]);
  });

  it("holds one column under 75rem when the aside follows", () => {
    const oneColumn = "grid-template-columns: minmax(0, 1fr);";
    expect(mediaBlocks("max-width: 74.999rem")).toContain(`.kz-hero[data-aside-on="after"] > .kz-frame { ${oneColumn} }`);
    // The default is untouched: one column under 720 px, the aside above the title.
    expect(mediaBlocks("max-width: 720px")).toContain(`.kz-hero > .kz-frame { ${oneColumn} }`);
    expect(mediaBlocks("max-width: 720px")).toContain(".kz-hero-aside { order: -1; justify-content: flex-start; }");
    const { container } = render(<PageHero title="Hub" aside={<span>bird</span>} />);
    expect(container.querySelector<HTMLElement>(".kz-hero")!.dataset.asideOn).toBeUndefined();
  });

  it("says the state in one plain sentence", async () => {
    const { container } = render(<PageHero title="Hub" lead="What it does." status="Access is by invitation." backdrop="none" />);
    const status = screen.getByText("Access is by invitation.");
    expect(status.tagName).toBe("P");
    expect(status.previousElementSibling?.textContent).toBe("What it does.");
    expect(status.hasAttribute("role")).toBe(false);
    expect(status.hasAttribute("aria-live")).toBe(false);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("stacks what follows the lead when asked, one row otherwise", () => {
    const { container, rerender } = render(<PageHero title="Hub" stack><p>a</p><p>b</p></PageHero>);
    const extra = () => container.querySelector(".kz-hero-extra")!;
    expect(extra().hasAttribute("data-stack")).toBe(true);
    expect(css).toMatch(/\.kz-hero-extra\[data-stack\] \{[^}]*flex-direction: column;/);
    rerender(<PageHero title="Hub"><p>a</p><p>b</p></PageHero>);
    expect(extra().hasAttribute("data-stack")).toBe(false);
  });

  it("arrives only when asked", () => {
    const { container, rerender } = render(<PageHero title="Home" backdrop="none" />);
    const hero = () => container.querySelector<HTMLElement>(".kz-hero")!;
    expect(hero().dataset.arrive).toBeUndefined();
    rerender(<PageHero title="Home" backdrop="none" data-arrive="" />);
    expect(hero().dataset.arrive).toBe("");
  });
});
