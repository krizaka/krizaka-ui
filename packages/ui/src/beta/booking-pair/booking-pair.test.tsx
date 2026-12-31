import { existsSync } from "node:fs";

import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { renderToString } from "react-dom/server";

import SalonExample from "../../../registry/examples/beta/booking-pair/salon";
import { axeViolations } from "../../test/axe";
import { stubClock } from "../../test/frames";
import { meta as laneMeta } from "../gate-lane/meta";
import { meta as historyMeta } from "../setting-history/meta";
import { BookingPair, type BookingPairProps, type BookingTime } from "./index";
import { meta } from "./meta";

const at = (time: string) => `2026-10-22T${time}:00Z`;
const time = (id: string, start: string): BookingTime => ({ id, label: start, row: { start: at(start), title: `New at ${start}` } });
const labels = { shop: "The shop", service: "Cut", day: "Today", times: "Free times", taken: "Taken", full: "Full", agenda: "Your agenda", added: "It is in the agenda." };
const props: BookingPairProps = {
  times: [time("a", "10:00"), time("b", "13:00"), time("c", "16:00")],
  agenda: [
    { id: "louis", start: at("15:00"), title: "Louis" },
    { id: "maya", start: at("09:00"), title: "Maya" },
  ],
  timeZone: "UTC",
  labels,
};
const rows = () =>
  within(screen.getByRole("list", { name: "Your agenda" }))
    .getAllByRole("listitem")
    .map((row) => /Maya|Louis|New at .*/.exec(row.textContent!)?.[0]);
const chip = (label: string) => screen.getByRole<HTMLButtonElement>("button", { name: new RegExp(`^${label}`) });
const pass = (ms: number) => act(() => vi.advanceTimersByTime(ms));
const lessMotion = () => vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("reduce"), addEventListener: () => undefined, removeEventListener: () => undefined }));

describe("BookingPair", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("a pressed time enters the agenda", () => {
    const told = vi.fn();
    render(<BookingPair {...props} onTake={told} />);
    expect(rows()).toEqual(["Maya", "Louis"]);
    fireEvent.click(chip("13:00"));
    // It jumps first, then it is taken.
    expect(chip("13:00").getAttribute("aria-pressed")).toBe("true");
    expect(rows()).toHaveLength(2);
    pass(400);
    expect(chip("13:00").disabled).toBe(true);
    expect(chip("13:00").textContent).toContain("Taken");
    expect(rows()).toEqual(["Maya", "New at 13:00", "Louis"]);
    expect(screen.getByText("New at 13:00").closest("li")!.dataset["kzArrive"]).toBe("");
    expect(told.mock.calls).toEqual([["b", "reader"]]);
    expect(screen.getByRole("status").textContent).toBe("13:00: It is in the agenda.");
  });

  it("a second press while the first one jumps loses neither", () => {
    render(<BookingPair {...props} />);
    fireEvent.click(chip("16:00"));
    fireEvent.click(chip("16:00"));
    fireEvent.click(chip("10:00"));
    pass(400);
    expect(rows()).toEqual(["Maya", "New at 10:00", "Louis", "New at 16:00"]);
  });

  it("takes its own time once, in view, and says nothing over the reader", () => {
    const clock = stubClock();
    const told = vi.fn();
    render(<BookingPair {...props} shows="b" onTake={told} />);
    pass(5000);
    expect(rows()).toHaveLength(2);
    // Seen, then gone before it began: it waits for the reader to come back.
    clock.look(true);
    pass(500);
    clock.look(false);
    pass(5000);
    expect(rows()).toHaveLength(2);
    clock.look(true);
    pass(1500);
    pass(400);
    expect(rows()).toEqual(["Maya", "New at 13:00", "Louis"]);
    expect(told.mock.calls).toEqual([["b", "block"]]);
    expect(screen.getByRole("status").textContent).toBe("");
    clock.look(false);
    clock.look(true);
    pass(5000);
    expect(told).toHaveBeenCalledTimes(1);
  });

  it("a reader who came first is never interrupted", () => {
    const clock = stubClock();
    render(<BookingPair {...props} shows="b" />);
    clock.look(true);
    fireEvent.click(chip("10:00"));
    pass(5000);
    expect(rows()).toEqual(["Maya", "New at 10:00", "Louis"]);
  });

  it("reduced motion takes the time at once", () => {
    lessMotion();
    const clock = stubClock();
    render(<BookingPair {...props} shows="b" />);
    clock.look(true);
    expect(rows()).toEqual(["Maya", "New at 13:00", "Louis"]);
    fireEvent.click(chip("16:00"));
    expect(rows()).toEqual(["Maya", "New at 13:00", "Louis", "New at 16:00"]);
  });

  it("the keyboard keeps its place when its time is taken", () => {
    render(<BookingPair {...props} />);
    for (const [label, next] of [["13:00", "16:00"], ["16:00", "10:00"]] as const) {
      chip(label).focus();
      fireEvent.click(chip(label));
      pass(400);
      expect(document.activeElement).toBe(chip(next));
    }
  });

  it("a time the host closed stays closed, and the server renders the start", () => {
    const html = renderToString(<BookingPair {...props} times={[{ ...time("a", "10:00"), disabled: true }]} shows="a" />);
    expect(html).toContain("disabled");
    expect(html).toContain("Taken");
    expect(html).not.toContain("New at 10:00");
  });

  it("the block has its catalogue entry", () => {
    for (const [folder, story, entry] of [["booking-pair", "BookingPair", meta], ["gate-lane", "GateLane", laneMeta], ["setting-history", "SettingHistory", historyMeta]] as const) {
      expect(entry.web.imports).toContain(story);
      expect(existsSync(`src/beta/${folder}/${story}.stories.tsx`)).toBe(true);
      for (const { name } of entry.web.examples) {
        expect(existsSync(`registry/examples/beta/${folder}/${name}.tsx`)).toBe(true);
      }
    }
  });

  it("has no accessibility violation, and no button that does nothing", async () => {
    vi.useRealTimers();
    const { container } = render(<SalonExample />);
    expect(within(screen.getByRole("list", { name: "Your agenda" })).queryAllByRole("button")).toEqual([]);
    expect(await axeViolations(container)).toEqual([]);
  });
});
