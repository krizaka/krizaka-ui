import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createPortal } from "react-dom";

import { axeViolations } from "../test/axe";
import { ChipRow } from "./index";

const row = (
  <ChipRow label="For whom?" hint="Pick one.">
    <ChipRow.Item href="#a" selected>
      Tenants
    </ChipRow.Item>
    <ChipRow.Item href="#b">Landlords</ChipRow.Item>
    <ChipRow.Item href="#c" badge="Soon">
      Agencies
    </ChipRow.Item>
  </ChipRow>
);

describe("ChipRow", () => {
  it("is a nav named by its label, described by the hint, a list of links, with no axe violation", async () => {
    const { container } = render(row);
    const nav = screen.getByRole("navigation", { name: "For whom?" });
    expect(document.getElementById(nav.getAttribute("aria-describedby")!)?.textContent).toBe("Pick one.");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("marks the current item with aria-current and shows a badge", () => {
    render(row);
    expect(screen.getByRole("link", { name: "Tenants" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: "Landlords" }).getAttribute("aria-current")).toBeNull();
    expect(screen.getByRole("link", { name: /Agencies/ }).textContent).toContain("Soon");
  });

  it("gives every item a 44 px target, scrolls with snap on a phone and wraps from md", () => {
    render(row);
    expect(screen.getByRole("link", { name: "Tenants" }).className).toContain("min-h-11");
    const list = screen.getByRole("list");
    expect(list.className).toContain("snap-x");
    expect(list.className).toContain("overflow-x-auto");
    expect(list.className).toContain("md:flex-wrap");
  });

  it("moves focus with the arrows, Home and End", async () => {
    const user = userEvent.setup();
    render(row);
    screen.getByRole("link", { name: "Tenants" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "Landlords" }));
    await user.keyboard("{End}");
    expect(document.activeElement).toBe(screen.getByRole("link", { name: /Agencies/ }));
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(screen.getByRole("link", { name: /Agencies/ }));
    await user.keyboard("{Home}");
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "Tenants" }));
  });

  it("stops at the first chip, and leaves the keys to a control that is not a chip", async () => {
    const user = userEvent.setup();
    render(
      <ChipRow label="Tags">
        <ChipRow.Item href="#a">First</ChipRow.Item>
        <ChipRow.Item href="#b">Second</ChipRow.Item>
        <li>
          <input aria-label="Other" />
        </li>
      </ChipRow>,
    );
    const first = screen.getByRole("link", { name: "First" });
    first.focus();
    await user.keyboard("{ArrowLeft}");
    expect(document.activeElement).toBe(first);
    const other = screen.getByRole("textbox", { name: "Other" });
    other.focus();
    await user.keyboard("{ArrowRight}{ArrowLeft}{Home}{End}");
    expect(document.activeElement).toBe(other);
  });

  it("leaves the keys to a button drawn from the row through a portal (a popover, a dialog)", () => {
    render(
      <ChipRow label="Tags">
        <ChipRow.Item href="#a">First</ChipRow.Item>
        <ChipRow.Item href="#b">Second</ChipRow.Item>
        <li>{createPortal(<button type="button">Apply</button>, document.body)}</li>
      </ChipRow>,
    );
    const apply = screen.getByRole("button", { name: "Apply" });
    apply.focus();
    for (const key of ["ArrowRight", "ArrowLeft", "Home", "End"]) {
      expect(fireEvent.keyDown(apply, { key }), `${key} stays with the browser`).toBe(true);
      expect(document.activeElement).toBe(apply);
    }
  });

  it("runs a chip's own key handler first, which may keep the key, and moves from your router's link too", async () => {
    const user = userEvent.setup();
    const heard = vi.fn();
    render(
      <ChipRow label="Tags">
        <ChipRow.Item href="#a" onKeyDown={(event) => (event.key === "End" ? event.stopPropagation() : heard(event.key))}>
          First
        </ChipRow.Item>
        <ChipRow.Item asChild>
          <a href="/b">Second</a>
        </ChipRow.Item>
        <ChipRow.Item href="#c">Third</ChipRow.Item>
      </ChipRow>,
    );
    const [first, second, third] = screen.getAllByRole("link");
    first!.focus();
    await user.keyboard("{End}");
    expect(document.activeElement).toBe(first);
    await user.keyboard("{ArrowRight}");
    expect(heard).toHaveBeenCalledExactlyOnceWith("ArrowRight");
    expect(document.activeElement).toBe(second);
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(third);
  });

  it("scrolls the chip it focuses into view", async () => {
    const user = userEvent.setup();
    render(row);
    const next = screen.getByRole("link", { name: "Landlords" });
    const scroll = vi.fn();
    next.scrollIntoView = scroll;
    screen.getByRole("link", { name: "Tenants" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(scroll).toHaveBeenCalledExactlyOnceWith({ block: "nearest", inline: "nearest" });
  });

  it("renders your router's link with asChild", () => {
    render(
      <ChipRow label="Tags">
        <ChipRow.Item asChild selected>
          <a href="/x" data-router>
            X
          </a>
        </ChipRow.Item>
      </ChipRow>,
    );
    const link = screen.getByRole("link", { name: "X" });
    expect(link.hasAttribute("data-router")).toBe(true);
    expect(link.getAttribute("aria-current")).toBe("page");
    expect(link.className).toContain("min-h-11");
  });

  it("shows a decorative marker and a muted count; aria-current is kept (#3992)", async () => {
    const { container } = render(
      <ChipRow label="Filter your documents">
        <ChipRow.Item href="#r" selected marker="red" count={6} aria-label="Rosemont 6 documents">
          Rosemont
        </ChipRow.Item>
        <ChipRow.Item href="#v" marker="blue" count={3}>
          Villeray
        </ChipRow.Item>
      </ChipRow>,
    );
    const link = screen.getByRole("link", { name: "Rosemont 6 documents" });
    expect(link.getAttribute("aria-current")).toBe("page");
    const marker = link.querySelector("[data-marker]") as HTMLElement;
    expect(marker.dataset.marker).toBe("red");
    expect(marker.getAttribute("aria-hidden")).toBe("true");
    expect(link.firstElementChild).toBe(marker);
    const count = link.lastElementChild as HTMLElement;
    expect(count.textContent).toBe("6");
    expect(count.className).toContain("tabular-nums");
    expect(count.className).toContain("text-fg-muted");
    expect(link.className).not.toMatch(/bg-\(--kz-marker\)/);
    expect(screen.getByRole("link", { name: "Villeray 3" })).toBeTruthy();
    expect(await axeViolations(container)).toEqual([]);
  });

  it("keeps the marker and the count when the chip is your router's link (asChild)", () => {
    render(
      <ChipRow label="Tags">
        <ChipRow.Item asChild marker="amber" count={0}>
          <a href="/x" data-router>
            To review
          </a>
        </ChipRow.Item>
      </ChipRow>,
    );
    const link = screen.getByRole("link", { name: /To review/ });
    expect(link.hasAttribute("data-router")).toBe(true);
    expect(link.querySelector("[data-marker]")?.getAttribute("data-marker")).toBe("amber");
    expect(link.textContent).toBe("To review0");
  });

  it("passes axe on a row of six markers", async () => {
    const markers = ["blue", "green", "amber", "red", "violet", "gray"] as const;
    const { container } = render(
      <ChipRow label="Filter">
        {markers.map((m, i) => (
          <ChipRow.Item key={m} href={`#${m}`} marker={m} count={i + 1}>
            {m}
          </ChipRow.Item>
        ))}
      </ChipRow>,
    );
    expect(container.querySelectorAll("[data-marker]")).toHaveLength(6);
    expect(await axeViolations(container)).toEqual([]);
  });
});
