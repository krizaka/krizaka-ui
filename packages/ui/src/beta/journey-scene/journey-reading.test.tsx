import { act, cleanup, render, screen } from "@testing-library/react";

import ReadingExample from "../../../registry/examples/beta/journey-scene/reading";
import { axeViolations } from "../../test/axe";
import { type Clock, stubClock } from "../../test/frames";
import { stubMotion } from "../../test/motion";
import { driveTo } from "./journey-reading";
import type { Frame } from "./world";

const drawn: Frame[] = [];
const spot = { left: 10, top: 10, width: 50, height: 50, bird: 60 };
vi.mock("./journey-world", () => ({
  createWorld: () => ({
    fit: () => undefined,
    draw: (frame: Frame) => {
      drawn.push(frame);
      return { duck: spot, falcon: spot, owl: spot, pigeon: spot, card: { center: 200, bottom: 400 }, small: false };
    },
  }),
}));

let clock: Clock;
let motion: ReturnType<typeof stubMotion>;
/** How far the page is scrolled. */
let scrolled = 0;
const ROW = 400;
beforeEach(() => {
  drawn.length = 0;
  scrolled = 0;
  motion = stubMotion();
  clock = stubClock();
  motion.layout((el) => {
    const row = [...document.querySelectorAll("[data-check]")].indexOf(el);
    return { x: 0, y: Math.max(0, row) * ROW - scrolled, width: 600, height: ROW };
  });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

async function show() {
  render(<ReadingExample />);
  clock.look(true);
  await act(async () => {
    await vi.dynamicImportSettled();
  });
}
/** The reader scrolls until this row is under their eye. */
function readRow(row: number) {
  scrolled = row * ROW + ROW / 2 - globalThis.innerHeight / 2;
  act(() => {
    globalThis.dispatchEvent(new Event("scroll"));
  });
  clock.run(80);
}
const panel = () => screen.getByTestId("journey-panel").textContent;

describe("JourneyReading", () => {
  it("the panel follows the step being read", async () => {
    await show();
    readRow(0);
    expect(panel()).toContain("Not like that.");
    readRow(2);
    expect(panel()).toContain("Do it again.");
    clock.run(8000);
    expect(drawn.at(-1)).toMatchObject({ at: 2000, speed: 0 });
    // The signals before the one that is read are green, this one refuses.
    expect(drawn.at(-1)!.signals.map(({ open }) => Math.round(open))).toEqual([1, 1, 0]);
    readRow(3);
    expect(panel()).toContain("Accepted.");
  });

  it("rests once the train is at its signal", async () => {
    await show();
    readRow(0);
    clock.run(12_000);
    expect(clock.waiting()).toBe(0);
  });

  it("under reduced motion the train is already there", async () => {
    motion.reduce();
    await show();
    readRow(1);
    expect(drawn.at(-1)).toMatchObject({ at: 1000, speed: 0, dt: 0 });
    expect(clock.waiting()).toBe(0);
    expect(panel()).toContain("almost. where is the proof?");
  });

  it("the method is whole in the text", async () => {
    await show();
    const list = screen.getByRole("list");
    expect(list.textContent).toContain("use it without showing it");
    expect(await axeViolations(screen.getByRole("region"))).toEqual([]);
  });

  it("the train stops at its target, from either side", () => {
    for (const from of [-520, 5200]) {
      let drive = { at: from, speed: 0 };
      for (let i = 0; i < 800; i++) {
        drive = driveTo(drive, 2000, 0.02);
      }
      expect(drive).toEqual({ at: 2000, speed: 0 });
    }
  });
});
