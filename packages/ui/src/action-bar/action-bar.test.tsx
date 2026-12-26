import { readFileSync } from "node:fs";
import { join } from "node:path";

import { render, screen } from "@testing-library/react";

import { axeViolations } from "../test/axe";
import { ActionBar } from "./index";

/** The selectors of blocks.css that give an action's glyph the accent (or the page's hue). */
const accentSelectors = [...readFileSync(join(import.meta.dirname, "../blocks.css"), "utf8").replaceAll(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{([^{}]*)\}/g)]
  .filter(([, selector, body]) => selector!.includes(".kz-actions") && /(?:^|[\s;])color:[^;]*accent/.test(body!))
  .map(([, selector]) => selector!.trim());

describe("ActionBar", () => {
  it("lists link actions with their words, the first primary, with no axe violation", async () => {
    const { container } = render(
      <ActionBar
        label="What next"
        primaryFirst
        actions={[
          { href: "#docs", label: "Read" },
          { href: "https://github.com/krizaka", label: "Code" },
        ]}
      />,
    );
    expect(screen.getByRole("list", { name: "What next" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Read" }).className).toContain("bg-accent");
    expect(screen.getByRole("link", { name: "Code" }).getAttribute("target")).toBe("_blank");
    expect(await axeViolations(container)).toEqual([]);
  });

  it("names icon actions by their words, shown as a tooltip", async () => {
    const { container } = render(<ActionBar variant="icons" label="Talk" actions={[{ href: "https://x.dev/d", label: "Discuss", icon: <svg aria-hidden /> }]} />);
    const link = screen.getByRole("link", { name: "Discuss" });
    expect(link.dataset.tip).toBe("Discuss");
    expect(await axeViolations(container)).toEqual([]);
  });

  it("the mark of the primary action has the colour of its words", () => {
    const actions = [
      { href: "https://krizaka.com/contact", label: "Contact us" },
      { href: "https://github.com/krizaka", label: "Code" },
    ];
    render(<ActionBar primaryFirst actions={actions} />);
    const accented = (name: string) => accentSelectors.some((selector) => screen.getByRole("link", { name }).querySelector("svg")!.matches(selector));
    expect(accentSelectors.length).toBeGreaterThan(0);
    expect(accented("Contact us")).toBe(false);
    expect(accented("Code")).toBe(true);
  });
});
