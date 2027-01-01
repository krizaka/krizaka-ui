// What stands along the track: the depot of the start, the gantries with their boards and lanterns, the signal, the
// switch cabin of the one who reviews, the station.
import { clamp } from "../../../media";
import { ARM, BRASS, CREAM, faded, GOLD, GREEN, INK, LAMP_LIGHT, PANE, RED, SNOW, STEEL, WALL, WALL_EDGE, WINDOW_LIGHT } from "./palette";
import { glow } from "./sky";
import type { Point, Stage } from "./stage";

/** One signal of the line: where the load stops for it, and how open it is (0 refused, 1 accepted). */
export interface Signal {
  readonly at: number;
  readonly open: number;
  /** A gate that is not a refusal: its lamp is gold until it opens (the review, while the change is read). */
  readonly waiting?: boolean;
}

interface House {
  readonly width: number;
  readonly height: number;
  readonly roof: number;
  readonly wall: string;
}
/** A house seen from the front, snow on its roof. */
function house(s: Stage, x: number, y: number, k: number, { width, height, roof, wall }: House) {
  s.box([x, y - height * k, width * k, height * k], [wall, 0]);
  const eaves = y - height * k;
  const ridge = y - (height + roof) * k;
  s.shape([[x - 18 * k, eaves], [x + 26 * k, ridge], [x + (width - 26) * k, ridge], [x + (width + 18) * k, eaves]], WALL_EDGE, 0);
  const foot = y - (height + roof * 0.45) * k;
  const left = x + (26 - 44 * 0.55) * k;
  const right = x + (width - 26 + 44 * 0.55) * k;
  const count = Math.max(6, Math.round(width / 34) * 2);
  const drips = Array.from({ length: count - 1 }, (_, i): Point => [right + ((left - right) * (i + 1)) / count, y - (height + roof * (i % 2 ? 0.56 : 0.28)) * k]);
  s.shape([[left, foot], [x + 26 * k, ridge], [x + (width - 26) * k, ridge], [right, foot], ...drips], SNOW, 0);
}
function windowAt(s: Stage, x: number, y: number, width: number, height: number, lit = true) {
  s.box([x, y, width, height], [lit ? WINDOW_LIGHT : PANE, 1, INK]);
  s.line([[x + width / 2, y], [x + width / 2, y + height]]);
}

/** The depot where the change is born. */
export function startHouse(s: Stage) {
  const z = 1.5;
  const k = s.size(z);
  const x = s.x(-1010, z);
  const y = s.y(z);
  if (!s.sees(x, 700, 0)) {
    return;
  }
  house(s, x, y, k, { width: 480, height: 150, roof: 92, wall: WALL });
  s.box([x + 330 * k, y - 128 * k, 108 * k, 128 * k], [WINDOW_LIGHT, 1, INK], [54 * k, 54 * k, 0, 0]);
  s.line([[x + 384 * k, y - 128 * k], [x + 384 * k, y]]);
  for (let i = 0; i < 4; i++) {
    windowAt(s, x + (34 + i * 70) * k, y - 106 * k, 38 * k, 50 * k, i !== 2);
  }
}

/** How near the train must be for a gantry's lantern to be fully lit, and where its light is gone. */
const LIT_WITHIN = 120;
const DARK_BEYOND = 620;

/**
 * A gantry over the track, with the name of the place and its lantern: the lantern lights up as the train comes in.
 * `clear` is the height the load needs under it.
 */
export function board(s: Stage, at: number, words: string, color: string, clear: number) {
  const { small, scale, wagon, track } = s.framing;
  const z = 1.2;
  const x = s.x(at - 0.6 * wagon, z);
  if (!s.sees(x, 320, 320)) {
    return;
  }
  const top = track - 52 * scale - clear - (small ? 50 : 60);
  const height = small ? 28 : 34;
  const k = s.size(z);
  s.g.font = `700 ${small ? 14 : 17}px "Plus Jakarta Sans",system-ui,sans-serif`;
  const width = s.g.measureText(words).width + 30;
  const half = Math.max(width / 2 + 26, (small ? 120 : 190) * k);
  const lit = clamp((DARK_BEYOND - Math.abs(at - s.at)) / (DARK_BEYOND - LIT_WITHIN), 0, 1);
  for (const side of [-half, half]) {
    s.fillRect(x + side - 3 * k, top - 14, 6 * k, s.y(z) - top + 14, INK);
  }
  s.fillRect(x - half - 10, top - 14, half * 2 + 20, 5, INK);
  s.fillRect(x - half - 10, top - 18, half * 2 + 20, 4, SNOW);
  for (const side of [-0.3, 0.3]) {
    s.fillRect(x + width * side - 1, top - 10, 2, 12, INK);
  }
  // The lantern hangs at the end of the beam.
  const lampX = x - half + 16;
  const lampY = top + 12;
  s.fillRect(lampX - 1, top - 10, 2, 12, INK);
  glow(s.g, lampX, lampY + 4, 24 + lit * 52, LAMP_LIGHT, 0.22 + lit * 0.6);
  s.box([lampX - 6, lampY - 4, 12, 16], [lit > 0.5 ? LAMP_LIGHT : GOLD, 1, INK], 2);
  s.shape([[lampX - 8, lampY - 4], [lampX, lampY - 11], [lampX + 8, lampY - 4]], INK, 0);
  s.box([x - width / 2, top, width, height], [CREAM, 1.4, INK], 3);
  s.fillRect(x - width / 2 + 1, top + height - 5, width - 2, 4, color);
  s.g.textAlign = "center";
  s.g.textBaseline = "middle";
  s.g.fillStyle = INK;
  s.g.fillText(words, x, top + height / 2 - 1);
}

/** The switch cabin of the one who reviews: its window holds the owl. */
export function cabin(s: Stage, at: number) {
  const z = 1.34;
  const k = s.size(z);
  const x = s.x(at, z);
  const y = s.y(z);
  if (!s.sees(x, 400, 60)) {
    return;
  }
  for (const leg of [22, 226]) {
    s.fillRect(x + leg * k, y - 128 * k, 12 * k, 128 * k, INK);
  }
  s.line([[x + 30 * k, y - 6 * k], [x + 230 * k, y - 124 * k]], 1.4, INK);
  s.line([[x + 230 * k, y - 6 * k], [x + 30 * k, y - 124 * k]]);
  house(s, x, y - 124 * k, k, { width: 260, height: 150, roof: 62, wall: WALL });
  glow(s.g, x + 130 * k, y - 208 * k, 150 * k, WINDOW_LIGHT, 0.3);
  s.box([x + 46 * k, y - 262 * k, 168 * k, 108 * k], [WINDOW_LIGHT, 1.2, INK], 3);
  s.zigzag([x + 8 * k, y - 142 * k, 244 * k, 10 * k], 20, GOLD, 1.6);
}

function clockTower(s: Stage, x: number, y: number, k: number) {
  s.box([x, y - 300 * k, 118 * k, 300 * k], [WALL, 0]);
  s.shape([[x - 12 * k, y - 300 * k], [x + 59 * k, y - 392 * k], [x + 130 * k, y - 300 * k]], WALL_EDGE, 0);
  s.shape([[x + 24 * k, y - 346 * k], [x + 59 * k, y - 392 * k], [x + 94 * k, y - 346 * k], [x + 72 * k, y - 356 * k], [x + 54 * k, y - 344 * k]], SNOW, 0);
  glow(s.g, x + 59 * k, y - 240 * k, 70 * k, LAMP_LIGHT, 0.35);
  s.dot(x + 59 * k, y - 240 * k, 33 * k, CREAM, 1.4, BRASS);
  s.line([[x + 59 * k, y - 262 * k], [x + 59 * k, y - 240 * k], [x + 74 * k, y - 232 * k]], 1.6, INK);
  s.zigzag([x + 8 * k, y - 180 * k, 102 * k, 12 * k], 8, GOLD, 2);
}
/** The station of the arrival, its platform along the track. */
export function station(s: Stage, end: number) {
  const z = 1.62;
  const k = s.size(z);
  const x = s.x(end - 860, z);
  const y = s.y(z);
  if (x > s.width + 60) {
    return;
  }
  house(s, x, y, k, { width: 1240, height: 172, roof: 80, wall: WALL });
  for (let i = 0; i < 14; i++) {
    windowAt(s, x + (40 + i * 86) * k, y - 126 * k, 44 * k, 74 * k, i % 5 !== 3);
  }
  clockTower(s, x + 1240 * k, y, k);
  const { scale } = s.framing;
  const top = s.y(1.42);
  const edge = s.y(1.16);
  const from = s.x(end - 1000, 1.3);
  s.fillRect(from, top, s.width * 3, edge - top, "#d5dff0");
  s.fillRect(from, edge, s.width * 3, 8 * scale, "#6f87ae");
  s.fillRect(from, edge - 5 * scale, s.width * 3, 3 * scale, GOLD);
}

/** The lamp of a signal: a steady light, red or green. */
function lamp(s: Stage, x: number, y: number, k: number, light: string) {
  glow(s.g, x, y, 58 * k, light, 0.5);
  s.box([x - 17 * k, y - 24 * k, 34 * k, 48 * k], [INK, 1, faded(STEEL, 0.5)], 7 * k);
  s.dot(x, y, 12 * k, light, 0);
}
/** A signal over the track: a lamp and an arm that rises when the change is accepted. */
export function signal(s: Stage, { at, open, waiting = false }: Signal) {
  const z = 1.1;
  const k = s.size(z);
  const x = s.x(at + 204, z);
  const y = s.y(z);
  if (!s.sees(x, 80, 260)) {
    return;
  }
  const top = y - 316 * k;
  const accepted = open > 0.5;
  s.fillRect(x - 5 * k, top, 10 * k, 316 * k, INK);
  s.fillRect(x - 5 * k, top - 3 * k, 10 * k, 3 * k, SNOW);
  s.line([[x, top + 62 * k], [x - 58 * k, top + 8 * k]], 1.6, INK);
  s.fillRect(x - 214 * k, top, 226 * k, 8 * k, INK);
  s.fillRect(x - 214 * k, top - 3 * k, 226 * k, 3 * k, SNOW);
  s.fillRect(x - 188 * k, top + 8 * k, 4 * k, 15 * k, INK);
  const shut = waiting ? GOLD : RED;
  lamp(s, x - 186 * k, top + 46 * k, k, accepted ? GREEN : shut);
  s.within(() => {
    s.g.translate(x, top + 92 * k);
    s.g.rotate(open * 0.85);
    const arm = waiting ? GOLD : ARM;
    s.box([-84 * k, -9 * k, 90 * k, 18 * k], [accepted ? GREEN : arm, 1, INK], 2);
    s.fillRect(-66 * k, -8 * k, 9 * k, 16 * k, CREAM);
  });
}

/** The colour under each board: the place it names. */
export const BOARD_COLORS = { start: GOLD, refused: RED, accepted: GREEN, review: STEEL, arrival: GREEN } as const;
