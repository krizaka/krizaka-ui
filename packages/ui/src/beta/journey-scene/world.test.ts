import { createWorld, type Frame, type WorldPlan } from "./world";
import { GREEN, RED } from "./world/palette";

type Stroke = readonly [name: string, ...values: unknown[]];

/** A drawing context that draws nothing and writes down every stroke: what the picture is made of. */
function pen(strokes: Stroke[]) {
  const gradient = { addColorStop: (at: number, color: string) => strokes.push(["addColorStop", at, color]) };
  const answers: Record<string, unknown> = { createLinearGradient: gradient, createRadialGradient: gradient, createPattern: {}, measureText: { width: 60 } };
  const held: Record<string, unknown> = {};
  return new Proxy(held, {
    get: (_, name: string) =>
      held[name] ??
      ((...values: unknown[]) => {
        strokes.push([name, ...values]);
        return answers[name];
      }),
    set: (_, name: string, value) => {
      held[name] = value;
      strokes.push([name, value]);
      return true;
    },
  });
}

const STOPS = [0, 900, 1800, 2700];
const BOARDS = { start: "The ticket", checks: "The checks", review: "The review", arrival: "Online" };
const plan = (frame: WorldPlan["frame"]): WorldPlan => ({ stops: STOPS, reviewAt: 1800, frame, ...(frame === "wide" ? { boards: BOARDS } : {}) });
const still: Frame = { at: 900, speed: 0, dt: 0, signals: [{ at: 900, open: 0 }, { at: 1800, open: 0 }], braking: false, arrived: false, cardHeight: 150 };

/** Draws `frames` in a canvas of `width` and gives the strokes of the last one, with where the birds and the card stand. */
function draw(frame: WorldPlan["frame"], width: number, frames: readonly Frame[]) {
  const strokes: Stroke[] = [];
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(pen(strokes) as never);
  const canvas = document.createElement("canvas");
  Object.defineProperties(canvas, { clientWidth: { value: width }, clientHeight: { value: 560 } });
  const world = createWorld(canvas, plan(frame))!;
  world.fit();
  const pictures = frames.map((one) => {
    strokes.length = 0;
    const spots = world.draw(one);
    return { spots, strokes: [...strokes] };
  });
  return pictures.at(-1)!;
}
const count = (strokes: readonly Stroke[], name: string) => strokes.filter(([one]) => one === name).length;
/** The strokes as text: a sprite or a gradient is compared by its place, not by its identity. */
const written = (strokes: readonly Stroke[]) => strokes.map((one) => JSON.stringify(one));
const colors = (strokes: readonly Stroke[]) => strokes.filter(([name]) => name === "fillStyle").map(([, color]) => color);

const PICTURES = [["wide", 1280], ["wide", 390], ["panel", 560], ["panel", 390]] as const;
/** From the start to past the station, rolling, then braking, then arrived. */
const ROAD: Frame[] = Array.from({ length: 60 }, (_, i) => ({
  ...still,
  at: i * 50,
  speed: 260,
  dt: 0.05,
  braking: i % 9 === 0,
  arrived: i > 54,
  load: { mark: (["moving", "refused", "accepted"] as const)[i % 3]!, lean: 0.02 },
}));

describe("the landscape of a journey", () => {
  afterEach(() => vi.restoreAllMocks());

  it.each(PICTURES)("%s, %i px: every stroke of the road has a place, and the pen is given back as it was", (frame, width) => {
    for (let length = 1; length <= ROAD.length; length += 6) {
      const { strokes } = draw(frame, width, ROAD.slice(0, length));
      expect(strokes.flat().filter((value) => typeof value === "number" && !Number.isFinite(value))).toEqual([]);
      expect(count(strokes, "save")).toBe(count(strokes, "restore"));
    }
  });

  it("is the same picture every time: the same road gives the same strokes", () => {
    expect(written(draw("wide", 1280, ROAD).strokes)).toEqual(written(draw("wide", 1280, ROAD).strokes));
  });

  it("stands still when no time passes", () => {
    expect(written(draw("wide", 1280, [still, still]).strokes)).toEqual(written(draw("wide", 1280, [still]).strokes));
  });

  it("the gate turns from red to green, and its board with it", () => {
    const shut = colors(draw("wide", 1280, [still]).strokes);
    const open = colors(draw("wide", 1280, [{ ...still, signals: still.signals.map((one) => ({ ...one, open: 1 })) }]).strokes);
    const times = (all: readonly unknown[], color: string) => all.filter((one) => one === color).length;
    expect(times(open, GREEN)).toBeGreaterThan(times(shut, GREEN));
    expect(times(open, RED)).toBeLessThan(times(shut, RED));
  });

  it("the boards carry the host's words, and a panel has none", () => {
    const boardsOf = (frame: WorldPlan["frame"]) => STOPS.flatMap((at) => draw(frame, 1280, [{ ...still, at }]).strokes.filter(([name]) => name === "fillText").map(([, words]) => words));
    expect(boardsOf("wide")).toEqual(expect.arrayContaining(Object.values(BOARDS)));
    expect(boardsOf("panel")).toEqual([]);
  });

  it("the paper falls at the arrival only", () => {
    const steps = (arrived: boolean) => Array.from({ length: 8 }, () => ({ ...still, at: 2700, dt: 0.05, arrived }));
    expect(draw("wide", 1280, steps(true)).strokes.length).toBeGreaterThan(draw("wide", 1280, steps(false)).strokes.length);
  });

  it("the card stands on the wagon, and the birds follow the road", () => {
    const { spots } = draw("wide", 1280, [still]);
    const later = draw("wide", 1280, [{ ...still, at: 1000 }]).spots;
    expect(spots.small).toBe(false);
    expect(spots.card.center).toBeLessThan(spots.duck.left);
    expect(later.card).toEqual(spots.card);
    expect(later.falcon.left).toBeLessThan(spots.falcon.left);
    expect(draw("wide", 390, [still]).spots.small).toBe(true);
  });

  it("without a drawing context there is no landscape", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    expect(createWorld(document.createElement("canvas"), plan("wide"))).toBeNull();
  });
});
