import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";

import FileExample from "../../../registry/examples/beta/gate-lane/file";
import { axeViolations } from "../../test/axe";
import { type Clock, stubClock } from "../../test/frames";
import { stubMotion } from "../../test/motion";
import { GateLane, type GateLaneProps, type LaneCase } from "./gate-lane";

const gates = [
  { id: "a", label: "Type" },
  { id: "b", label: "Virus" },
  { id: "c", label: "Readable" },
];
const cases: LaneCase[] = [
  { id: "bad", label: "An infected file", gate: "b", outcome: "refused", title: "Refused.", text: "It never got in." },
  { id: "good", label: "A clean file", outcome: "accepted", title: "Filed.", text: "All passed." },
  { id: "wait", label: "A doubtful file", gate: "c", outcome: "pending", title: "It waits.", text: "Someone will look." },
];
const lane = (props: Partial<GateLaneProps> = {}) => render(<GateLane label="Pick a file" gates={gates} cases={cases} {...props} />).container;
const lamps = (container: HTMLElement) => [...container.querySelectorAll<HTMLElement>("[data-gate]")].map((gate) => gate.dataset.shows);
const radio = (name: string) => screen.getByRole("radio", { name });

let clock: Clock;
let motion: ReturnType<typeof stubMotion>;
beforeEach(() => {
  vi.useFakeTimers();
  motion = stubMotion();
  clock = stubClock();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe("GateLane", () => {
  it("a failing check stops the lane", () => {
    const container = lane();
    expect(lamps(container)).toEqual(["passed", "refused", "idle"]);
    expect(screen.getByText("Refused.")).toBeTruthy();
    fireEvent.click(radio("A clean file"));
    expect(lamps(container)).toEqual(["passed", "passed", "passed"]);
    fireEvent.click(radio("A doubtful file"));
    expect(lamps(container)).toEqual(["passed", "passed", "pending"]);
    // Said once: one region speaks, and it says the whole verdict one time.
    fireEvent.click(radio("An infected file"));
    expect(lamps(container)).toEqual(["passed", "refused", "idle"]);
    expect(container.querySelectorAll("output, [role=status], [role=alert], [aria-live]")).toHaveLength(1);
    expect(screen.getByRole("status").textContent).toBe("Virus: Refused. It never got in.");
  });

  it("a picked case names its gate", () => {
    const onCaseChange = vi.fn();
    lane({ defaultCase: "good", onCaseChange });
    expect(screen.getByRole("status").textContent).toBe("");
    fireEvent.click(radio("An infected file"));
    expect(screen.getByRole("status").textContent).toBe("Virus: Refused. It never got in.");
    expect(onCaseChange).toHaveBeenCalledExactlyOnceWith("bad", "reader");
  });

  it("arrow keys change the case", () => {
    lane();
    const press = (key: string) => fireEvent.keyDown(document.activeElement!, { key });
    radio("An infected file").focus();
    press("ArrowDown");
    expect(document.activeElement).toBe(radio("A clean file"));
    expect(radio("A clean file").getAttribute("aria-checked")).toBe("true");
    press("End");
    press("ArrowRight");
    expect(document.activeElement).toBe(radio("An infected file"));
    expect(screen.getAllByRole("radio").filter((one) => one.tabIndex === 0)).toHaveLength(1);
  });

  it("a choice stops the automatic play", () => {
    const onCaseChange = vi.fn();
    lane({ autoplay: true, onCaseChange });
    wait(5000);
    expect(onCaseChange).not.toHaveBeenCalled();
    clock.look(true);
    wait(4200);
    expect(onCaseChange).toHaveBeenLastCalledWith("good", "lane");
    expect(screen.getByRole("status").textContent).toBe("");
    fireEvent.click(radio("An infected file"));
    wait(30_000);
    expect(radio("An infected file").getAttribute("aria-checked")).toBe("true");
    expect(screen.queryByRole("button", { name: "Pause the cases" })).toBeNull();
  });

  it("plays its cases once, and can be paused", () => {
    lane({ autoplay: true });
    clock.look(true);
    fireEvent.click(screen.getByRole("button", { name: "Pause the cases" }));
    wait(9000);
    expect(radio("An infected file").getAttribute("aria-checked")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Show the cases" }));
    for (let i = 0; i < 6; i++) {
      wait(4200);
    }
    expect(radio("An infected file").getAttribute("aria-checked")).toBe("true");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("the optional parts are optional", () => {
    const bare = lane();
    expect(bare.querySelector(".kz-lane-end, .kz-lane-aside, .kz-lane-journal, .kz-lane-backdrop")).toBeNull();
    const load = bare.querySelector<HTMLElement>(".kz-lane-load")!;
    expect([load.childNodes.length, load.dataset.marker]).toEqual([0, undefined]);
    cleanup();
    const dressed = lane({ marker: <svg data-testid="marker" />, backdrop: <svg data-testid="backdrop" /> });
    expect(dressed.querySelector(".kz-lane-load[data-marker] [data-testid=marker]")).toBeTruthy();
    expect(dressed.querySelector(".kz-lane-backdrop [data-testid=backdrop]")).toBeTruthy();
    cleanup();
    const { container } = render(<FileExample />);
    expect(container.querySelectorAll(".kz-lane-end")).toHaveLength(2);
    expect(screen.getByText(/Checked, then filed/)).toBeTruthy();
  });

  it("one case has no choice to make", () => {
    lane({ cases: cases.slice(0, 1) });
    expect(screen.queryByRole("radiogroup")).toBeNull();
  });

  it("reduced motion shows the verdict at once", () => {
    motion.reduce();
    lane({ autoplay: true });
    clock.look(true);
    wait(20_000);
    expect(screen.getByText("Refused.")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("has no accessibility violation", async () => {
    vi.useRealTimers();
    expect(await axeViolations(lane({ autoplay: true }))).toEqual([]);
  });
});
