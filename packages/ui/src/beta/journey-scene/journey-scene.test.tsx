import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";

import JourneyExample from "../../../registry/examples/beta/journey-scene/journey";
import { axeViolations } from "../../test/axe";
import { type Clock, stubClock } from "../../test/frames";
import { stubMotion } from "../../test/motion";
import { advance, GATE_AT, JOURNEY_STEPS, type Moment, moodsOf, placeAt, startOf, STOPS } from "./journey";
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
beforeEach(() => {
  drawn.length = 0;
  motion = stubMotion();
  clock = stubClock();
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

/** The scene on screen, its landscape there. */
async function show() {
  const view = render(<JourneyExample />);
  clock.look(true);
  await act(async () => {
    await vi.dynamicImportSettled();
  });
  return view.container.querySelector<HTMLElement>(".kz-journey")!;
}
const lastFrame = () => drawn.at(-1)!;

describe("the clock of the journey", () => {
  const play = (from: Moment, seconds: number, seen: (now: Moment) => void = () => undefined) => {
    let now = from;
    for (let spent = 0; spent < seconds; spent += 0.02) {
      now = advance(now, 0.02);
      seen(now);
    }
    return now;
  };

  it("the load stops at the refused gate and leaves once it is open", () => {
    const places = JOURNEY_STEPS.map((_, step) => placeAt(step, 1));
    expect(places).toEqual([...STOPS]);
    play(startOf(0), 22, (now) => {
      if (now.gate < 0.5) {
        expect(now.at).toBeLessThanOrEqual(GATE_AT + 0.001);
      }
      expect(now.at > GATE_AT && now.gate < 0.5).toBe(false);
    });
  });

  it("starts again after the arrival, with a gate that refuses", () => {
    const again = play(startOf(5), 5.3);
    expect(again.step).toBe(0);
    expect(again.gate).toBe(0);
    expect(again.veil).toBeGreaterThan(0);
  });

  it("the birds follow the story", () => {
    expect(moodsOf(startOf(2, true))).toMatchObject({ refused: true, accepted: false, arrived: false });
    expect(moodsOf(startOf(5, true))).toMatchObject({ refused: false, accepted: true, reviewed: true, arrived: true });
  });
});

describe("JourneyScene", () => {
  it("plays from step to step while it is seen", async () => {
    const scene = await show();
    expect(scene.dataset.step).toBe("ticket");
    clock.run(2800);
    expect(scene.dataset.step).toBe("write");
    expect(lastFrame().speed).toBeGreaterThan(0);
  });

  it("paused or out of view, the clock stands still", async () => {
    const scene = await show();
    clock.run(400);
    fireEvent.click(screen.getByRole("button", { name: "Pause the journey" }));
    expect(clock.waiting()).toBe(0);
    const { length } = drawn;
    clock.run(4000);
    expect(drawn).toHaveLength(length);
    expect(scene.dataset.step).toBe("ticket");

    fireEvent.click(screen.getByRole("button", { name: "Play the journey" }));
    expect(clock.waiting()).toBe(1);
    clock.look(false);
    expect(clock.waiting()).toBe(0);
  });

  it("under reduced motion one still picture, each step opened by hand", async () => {
    motion.reduce();
    const scene = await show();
    expect(clock.waiting()).toBe(0);
    expect(scene.dataset.step).toBe("refuse");
    expect(lastFrame()).toMatchObject({ at: GATE_AT, speed: 0, dt: 0 });
    expect(screen.queryByRole("button", { name: /Pause/ })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "The arrival" }));
    expect(scene.dataset.step).toBe("arrive");
    expect(lastFrame()).toMatchObject({ at: STOPS[5], speed: 0 });
    expect(clock.waiting()).toBe(0);
  });

  it("a press opens a step, and the story goes on from there", async () => {
    const scene = await show();
    fireEvent.click(screen.getByRole("button", { name: "The review" }));
    expect(scene.dataset.step).toBe("review");
    expect(screen.getByRole("button", { name: "The review" }).getAttribute("aria-current")).toBe("step");
    clock.run(5200);
    expect(scene.dataset.step).toBe("arrive");
  });

  it("every word is in the text, without the picture", async () => {
    const scene = await show();
    const story = within(scene).getByRole("list");
    expect(within(story).getAllByRole("listitem")).toHaveLength(6);
    expect(story.textContent).toContain("no. where is the proof?");
    expect(story.textContent).toContain("3 items, 3 counted");
    expect(await axeViolations(scene)).toEqual([]);
  });

  it("asks for the landscape only near the screen", () => {
    render(<JourneyExample />);
    expect(drawn).toHaveLength(0);
    expect(screen.getByRole("region", { name: /A change, from the ticket/ })).toBeTruthy();
  });
});
