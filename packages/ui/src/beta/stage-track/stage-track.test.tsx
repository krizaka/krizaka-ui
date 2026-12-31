import { render, screen, within } from "@testing-library/react";

import { axeViolations } from "../../test/axe";
import { type Stage, type StageItem, StageTrack, summaryText } from "./index";

const stages: Stage[] = [
  { key: "open", label: "Open", hint: "Being written" },
  { key: "review", label: "In review", count: 8 },
  { key: "queue", label: "In the queue" },
];
const items: StageItem[] = [
  { id: "2", stage: "review", label: "Two", tone: "warning", href: "/two" },
  { id: "1", stage: "open", label: "One", off: { mark: "‖", words: "waits for a check" } },
  { id: "3", stage: "review", label: "Three", tone: "success" },
  { id: "4", stage: "open", label: "Four" },
];
const track = (props = {}) => render(<StageTrack aria-label="Changes" stages={stages} items={items} end="main" {...props} />);

describe("StageTrack", () => {
  it("draws each item in its stage, in the order given, with its tone and its link", () => {
    track();
    const review = screen.getByRole("list", { name: "In review 8" });
    expect(within(review).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Two", "Three"]);
    expect(within(review).getByRole("link", { name: "Two" }).getAttribute("href")).toBe("/two");
    expect([...review.querySelectorAll<HTMLElement>("[data-tone]")].map((el) => el.dataset.tone)).toEqual(["warning", "success"]);
    expect(screen.getByText("main")).toBeTruthy();
  });

  it("draws what left the line under its stage, with its mark and its words", () => {
    track();
    const open = screen.getByRole("list", { name: "Open 2" });
    const rows = within(open).getAllByRole("listitem");
    expect(rows.map((li) => li.querySelector("[data-off]") !== null)).toEqual([false, true]);
    expect(rows[1]?.textContent).toBe("One‖ waits for a check");
    expect(screen.getByText("‖").getAttribute("aria-hidden")).toBe("true");
  });

  it("shows `max` items and how many more, and the head keeps the true count", () => {
    track({ max: 1 });
    expect(within(screen.getByRole("list", { name: "In review 8" })).getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("+7")).toBeTruthy();
    expect(screen.getByText("+1")).toBeTruthy();
  });

  it("keeps what left the line when it cuts, and draws its marks in colours that read", () => {
    const { container } = track({ max: 1, items: [items[3]!, items[1]!] });
    expect(within(screen.getByRole("list", { name: "Open 2" })).getByText("One")).toBeTruthy();
    expect(container.querySelector("[data-stage]")!.className).toContain("border-fg-muted");
    expect(container.querySelector<HTMLElement>("[data-off] span span")!.style.getPropertyValue("--kz-st-tone")).toBe("var(--kz-text-muted)");
  });

  it("stacks its stages until its own room is wide, and breaks a long word instead of cutting it", () => {
    const { container } = track();
    const line = container.querySelector("section > div")!;
    expect(line.className).toMatch(/(^| )flex-col( |$)/);
    expect(line.className).toContain("@3xl:flex-row");
    expect(container.innerHTML).not.toMatch(/truncate|overflow-hidden/);
    expect(screen.getByRole("link").className).toContain("wrap-anywhere");
  });

  it("names an empty stage without an empty list, and has no axe violation", async () => {
    const { container } = track();
    expect(screen.getAllByRole("list")).toHaveLength(2);
    expect(container.querySelector('[data-stage="queue"]')?.textContent).toBe("In the queue 0");
    expect(await axeViolations(container)).toEqual([]);
  });

  it("lets the host wrap an item and draw its link", () => {
    track({ renderItem: (item: StageItem, drawn: React.ReactElement) => <div data-wrap={item.id}>{drawn}</div>, linkAs: (p: React.ComponentProps<"a">) => <a data-router="" {...p} /> });
    expect(document.querySelectorAll("[data-wrap]")).toHaveLength(4);
    expect(screen.getByRole("link").hasAttribute("data-router")).toBe(true);
  });

  it("has a version in words", () => {
    expect(summaryText({ stages, items })).toBe("Open: 2 · One (waits for a check), Four\nIn review: 8 · Two, Three\nIn the queue: 0");
  });
});
