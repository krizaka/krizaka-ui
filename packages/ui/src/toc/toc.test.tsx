import { readFileSync } from "node:fs";
import { join } from "node:path";

import { fireEvent, render, screen } from "@testing-library/react";

import { axeViolations } from "../test/axe";
import { Toc, TocLayout } from "./index";

const items = [
  { id: "install", label: "Install" },
  { id: "status", label: "Status" },
];

const css = readFileSync(join(import.meta.dirname, "..", "blocks.css"), "utf8");

describe("Toc", () => {
  it("slides one mark to the section being read", () => {
    render(<Toc label="On this page" items={items} />);
    fireEvent.click(screen.getByRole("link", { name: "Status" }));
    expect(screen.getAllByRole("link", { current: "location" })).toEqual([screen.getByRole("link", { name: "Status" })]);
    // The mark is drawn once, on the list, hung on the current link; without anchor positioning the link keeps its own.
    const slides = css.slice(css.indexOf("@supports (anchor-scope: all)"));
    expect(slides).toMatch(/\.kz-toc a\[aria-current\] \{ anchor-name: --kz-toc-read; \}/);
    expect(slides).toMatch(/\.kz-toc ol::before \{[^}]*position-anchor: --kz-toc-read;[^}]*transition: top/);
    expect(css.slice(css.indexOf("prefers-reduced-motion"))).toMatch(/\.kz-toc ol::before[^{]*\{ transition: none/);
  });

  it("is a named navigation, the first section current, with no axe violation", async () => {
    const { container } = render(
      <TocLayout toc={<Toc label="On this page" items={items} />}>
        <h2 id="install">Install</h2>
        <h2 id="status">Status</h2>
      </TocLayout>,
    );
    const nav = screen.getByRole("navigation", { name: "On this page" });
    expect(nav.closest("aside")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Install" }).getAttribute("aria-current")).toBe("location");
    fireEvent.click(screen.getByRole("link", { name: "Status" }));
    expect(screen.getByRole("link", { name: "Status" }).getAttribute("aria-current")).toBe("location");
    expect(await axeViolations(container)).toEqual([]);
  });
});
