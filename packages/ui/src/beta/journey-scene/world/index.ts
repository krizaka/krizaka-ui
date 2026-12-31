// The drawn landscape of a journey, loaded on demand (its own file: `dist/beta/journey-world.js`). It knows where things
// are and draws one picture; it holds no clock and no word: the component says how far the train is, and places the
// real birds and the real card where the picture leaves room for them.
import { fields, foreground, wires } from "./land";
import { seeded } from "./palette";
import { board, BOARD_COLORS, cabin, signal, type Signal, startHouse, station } from "./places";
import { skyline } from "./sky";
import { type Framing, Stage } from "./stage";
import { drawnLoad, jolt, type LoadMark, RAIL, track, train } from "./train";
import { confetti, smoke, snow } from "./weather";

export type { LoadMark, Signal };

/** The names written on the boards of the road (a drawing: the same words stand in the page's text). */
export interface BoardWords {
  start: string;
  checks: string;
  review: string;
  arrival: string;
}
export interface WorldPlan {
  /** Where the train stops, in order: the last one is the station. */
  readonly stops: readonly number[];
  /** The stop of the one who reviews: its cabin is there. */
  readonly reviewAt: number;
  /** `wide`: a scene that fills its frame and leaves room for a real card. `panel`: a low picture beside a text. */
  readonly frame: "wide" | "panel";
  readonly boards?: BoardWords;
}
export interface Frame {
  readonly at: number;
  readonly speed: number;
  /** Seconds since the last picture; 0 draws a still one. */
  readonly dt: number;
  readonly signals: readonly Signal[];
  readonly braking: boolean;
  readonly arrived: boolean;
  /** Wide: the height of the real card, in pixels. */
  readonly cardHeight: number;
  /** Panel: how the drawn load looks and leans. */
  readonly load?: { readonly mark: LoadMark; readonly lean: number };
}
/** A place on the picture, in pixels from its top left corner. */
export interface Spot {
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
  /** The size of the bird itself, when its place is a window. */
  readonly bird: number;
}
export interface Spots {
  readonly duck: Spot;
  readonly falcon: Spot;
  readonly owl: Spot;
  readonly pigeon: Spot;
  /** The middle of the wagon and the height a card stands on. */
  readonly card: { readonly center: number; readonly bottom: number };
  readonly small: boolean;
}
export interface World {
  /** Reads the size of the canvas again. */
  fit(): void;
  draw(frame: Frame): Spots;
}

const wide = (width: number): Framing => {
  const small = width < 700;
  return { small, scale: small ? 0.6 : 1, horizon: small ? 262 : 286, track: small ? 438 : 498, wagon: small ? 378 : 366, anchor: small ? 230 : width * 0.55 };
};
const panel = (width: number, height: number): Framing => {
  const small = width < 480;
  return { small, scale: small ? 0.47 : 0.74, horizon: height * 0.6, track: height * 0.9, wagon: 190, anchor: width * 0.5 };
};

function spots(s: Stage, plan: WorldPlan, frame: Frame, cabinAt: number): Spots {
  const { scale, anchor, small, wagon, track: ground } = s.framing;
  const isWide = plan.frame === "wide";
  const bob = jolt(s);
  const near = s.size(1.1);
  const watched = frame.signals.reduce((best, one) => (Math.abs(one.at - s.at) < Math.abs(best.at - s.at) ? one : best));
  const falcon = small ? (isWide ? 84 : 62) : isWide ? 116 : 92;
  const falconAt = watched.at + (isWide ? (small ? 72 : 96) : 180);
  const pigeon = small ? (isWide ? 82 : 66) : isWide ? 112 : 96;
  const end = plan.stops.at(-1)!;
  const pigeonX = isWide && small ? s.x(end + 105, 1) : s.x(end + (isWide ? 276 : small ? 150 : 212), 1.2);
  const pigeonY = isWide && small ? ground - 118 : s.y(1.2) + 5;
  const pane = s.size(1.34);
  const standing = (x: number, y: number, bird: number): Spot => ({ left: x - bird / 2, top: y - bird * 0.9, width: bird, height: bird, bird });
  return {
    duck: { left: anchor + 12 * scale, top: s.y(RAIL) + (-155 + bob * 0.7) * scale, width: 54 * scale, height: 60 * scale, bird: 100 * scale },
    falcon: standing(s.x(falconAt, 1.1), s.y(1.1) - 316 * near + 1, falcon),
    owl: { left: s.x(cabinAt, 1.34) + 47 * pane, top: s.y(1.34) - 261 * pane, width: 166 * pane, height: 106 * pane, bird: 150 * pane },
    pigeon: standing(pigeonX, pigeonY, pigeon),
    card: { center: anchor - (wagon * scale) / 2 - 3, bottom: s.y(RAIL) - 53 * scale + bob },
    small,
  };
}

/** Prepares the landscape on `canvas`; `null` where the browser gives no drawing context. */
export function createWorld(canvas: HTMLCanvasElement, plan: WorldPlan): World | null {
  const context = canvas.getContext("2d");
  if (!context) {
    return null;
  }
  const s = new Stage(canvas, context);
  const isWide = plan.frame === "wide";
  const reframe = () => s.fit(isWide ? wide : panel);
  reframe();
  // One draw of numbers for what is sown, so the landscape is the same everywhere.
  const random = seeded(77);
  const land = fields(s, plan.stops, random);
  const sky = skyline(s, random);
  const flakes = snow(s, random);
  const steam = smoke(s);
  const papers = confetti(s);
  const { boards, stops, reviewAt } = plan;
  const cabinAt = () => {
    if (isWide) {
      return reviewAt + (s.framing.small ? 62 : 330);
    }
    return reviewAt + (s.framing.small ? 226 : 330);
  };
  const landmarks = ({ signals, cardHeight }: Frame) => {
    const end = stops.at(-1)!;
    if (boards) {
      startHouse(s);
      board(s, stops[0]!, boards.start, BOARD_COLORS.start, cardHeight);
      board(s, signals[0]!.at, boards.checks, signals[0]!.open > 0.5 ? BOARD_COLORS.accepted : BOARD_COLORS.refused, cardHeight);
      board(s, reviewAt, boards.review, BOARD_COLORS.review, cardHeight);
    }
    cabin(s, cabinAt());
    station(s, end);
    if (boards) {
      board(s, end, boards.arrival, BOARD_COLORS.arrival, cardHeight);
    }
    for (const one of signals) {
      signal(s, one);
    }
  };
  return {
    fit: () => {
      reframe();
      sky.fit();
    },
    draw: (frame) => {
      if (Math.abs(frame.at - s.at) > 200) {
        steam.clear();
      }
      s.at = frame.at;
      s.speed = frame.speed;
      s.time += frame.dt;
      s.begin();
      sky.draw();
      land();
      wires(s);
      landmarks(frame);
      track(s);
      steam.draw(frame.dt);
      train(s, frame.braking);
      if (frame.load) {
        drawnLoad(s, frame.load.mark, frame.load.lean);
      }
      foreground(s);
      papers(frame.dt, frame.arrived);
      flakes(frame.dt);
      return spots(s, plan, frame, cabinAt());
    },
  };
}
