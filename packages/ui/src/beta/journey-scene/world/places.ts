// What stands along the track: the house of the start, the signals, the cabin of the one who reviews, the station.
import { AMBER, BLUE, GREEN, INK, mix, PINK, RED, TEAL, VIOLET, WHITE, WINDOW_LIGHT, WOOD } from "./palette";
import type { Point, Stage } from "./stage";

/** One signal of the line: where the load stops for it, and how open it is (0 refused, 1 accepted). */
export interface Signal {
  readonly at: number;
  readonly open: number;
}

interface House {
  readonly width: number;
  readonly height: number;
  readonly roof: number;
  readonly wall: string;
  readonly tiles: string;
}
/** A house seen from the front, snow on its roof. */
function house(s: Stage, x: number, y: number, k: number, { width, height, roof, wall, tiles }: House) {
  s.box([x, y - height * k, width * k, height * k], [wall]);
  s.fillRect(x, y - height * k, width * k, 10 * k, "rgba(62,58,130,.13)");
  const eaves = y - height * k;
  const ridge = y - (height + roof) * k;
  s.shape([[x - 18 * k, eaves], [x + 26 * k, ridge], [x + (width - 26) * k, ridge], [x + (width + 18) * k, eaves]], tiles);
  const foot = y - (height + roof * 0.45) * k;
  const left = x + (26 - 44 * 0.55) * k;
  const right = x + (width - 26 + 44 * 0.55) * k;
  const count = Math.max(6, Math.round(width / 34) * 2);
  const drips = Array.from({ length: count - 1 }, (_, i): Point => [right + ((left - right) * (i + 1)) / count, y - (height + roof * (i % 2 ? 0.56 : 0.28)) * k]);
  s.shape([[left, foot], [x + 26 * k, ridge], [x + (width - 26) * k, ridge], [right, foot], ...drips], WHITE, 1.2);
}
function windowAt(s: Stage, x: number, y: number, width: number, height: number) {
  s.box([x, y, width, height], [WINDOW_LIGHT, 1.1]);
  s.line([[x + width / 2, y], [x + width / 2, y + height]]);
  s.line([[x, y + height * 0.42], [x + width, y + height * 0.42]]);
}

/** The house where the change is born. */
export function startHouse(s: Stage) {
  const z = 1.5;
  const k = s.size(z);
  const x = s.x(-1010, z);
  const y = s.y(z);
  if (!s.sees(x, 700, 0)) {
    return;
  }
  house(s, x, y, k, { width: 480, height: 150, roof: 92, wall: "#f7b9c8", tiles: PINK });
  s.box([x + 330 * k, y - 128 * k, 108 * k, 128 * k], ["#ffe3a3", 1.2], [54 * k, 54 * k, 0, 0]);
  s.line([[x + 384 * k, y - 128 * k], [x + 384 * k, y]]);
  for (let i = 0; i < 4; i++) {
    windowAt(s, x + (34 + i * 70) * k, y - 106 * k, 38 * k, 50 * k);
  }
}

/** A board above the load, with the name of the place. `clear` is the height the load needs under it. */
export function board(s: Stage, at: number, words: string, color: string, clear: number) {
  const { small, scale, wagon, track } = s.framing;
  const z = 1.2;
  const x = s.x(at - 0.6 * wagon, z);
  if (!s.sees(x, 260, 260)) {
    return;
  }
  const top = track - 52 * scale - clear - (small ? 46 : 54);
  const height = small ? 30 : 36;
  const k = s.size(z);
  s.g.font = `600 ${small ? 15 : 18}px "Plus Jakarta Sans",system-ui,sans-serif`;
  const width = s.g.measureText(words).width + 32;
  for (const side of [-0.36, 0.36]) {
    s.box([x + width * side - 2 * k, top, 4 * k, s.y(z) - top], [WHITE, 1.1]);
  }
  s.box([x - width / 2 + 3, top + 3, width, height], [color, 0], 4);
  s.box([x - width / 2, top, width, height], [WHITE], 4);
  s.g.textAlign = "center";
  s.g.textBaseline = "middle";
  s.g.fillStyle = mix(color, "#101728", 0.25);
  s.g.fillText(words, x, top + height / 2 + 1);
}

/** The cabin of the one who reviews: its window holds the owl. */
export function cabin(s: Stage, at: number) {
  const z = 1.34;
  const k = s.size(z);
  const x = s.x(at, z);
  const y = s.y(z);
  if (!s.sees(x, 400, 60)) {
    return;
  }
  for (const leg of [22, 226]) {
    s.box([x + leg * k, y - 128 * k, 12 * k, 128 * k], [WOOD, 1.2]);
  }
  s.line([[x + 30 * k, y - 6 * k], [x + 230 * k, y - 124 * k]], 1.1, INK);
  s.line([[x + 230 * k, y - 6 * k], [x + 30 * k, y - 124 * k]]);
  house(s, x, y - 124 * k, k, { width: 260, height: 150, roof: 62, wall: "#ddd5fb", tiles: VIOLET });
  s.box([x + 46 * k, y - 262 * k, 168 * k, 108 * k], [WINDOW_LIGHT], 3);
  s.zigzag([x + 8 * k, y - 142 * k, 244 * k, 10 * k], 20, VIOLET, 1.6);
}

function clockTower(s: Stage, x: number, y: number, k: number) {
  s.box([x, y - 300 * k, 118 * k, 300 * k], ["#ffc98f"]);
  s.shape([[x - 12 * k, y - 300 * k], [x + 59 * k, y - 392 * k], [x + 130 * k, y - 300 * k]], TEAL);
  s.shape([[x + 24 * k, y - 346 * k], [x + 59 * k, y - 392 * k], [x + 94 * k, y - 346 * k], [x + 72 * k, y - 356 * k], [x + 54 * k, y - 344 * k]], WHITE, 1.1);
  s.dot(x + 59 * k, y - 240 * k, 33 * k, WHITE);
  s.line([[x + 59 * k, y - 262 * k], [x + 59 * k, y - 240 * k], [x + 74 * k, y - 232 * k]]);
  s.zigzag([x + 8 * k, y - 180 * k, 102 * k, 12 * k], 8, PINK, 2);
}
/** The radio on the platform. */
function radio(s: Stage, x: number, y: number) {
  const beat = 1 + Math.sin(s.time * 9) * 0.06;
  s.within(() => {
    s.g.translate(x, y);
    s.g.scale(0.82, 0.82);
    s.g.beginPath();
    s.g.roundRect(-40, -70, 80, 24, 9);
    s.g.strokeStyle = INK;
    s.g.lineWidth = 3;
    s.g.stroke();
    s.box([-62, -56, 124, 56], [TEAL, 1.5], 5);
    for (const speaker of [-36, 36]) {
      s.dot(speaker, -24, 18, INK, 0);
      s.dot(speaker, -24, 12 * beat, WHITE, 0);
      s.dot(speaker, -24, 5 * beat, PINK, 0);
    }
    s.box([-14, -36, 28, 18], [AMBER, 1.2], 2);
    s.dot(-6, -27, 3, WHITE, 0.9);
    s.dot(6, -27, 3, WHITE, 0.9);
    for (let i = 0; i < 4; i++) {
      s.box([-15 + i * 8, -50, 5, 5], [i === 1 ? PINK : WHITE, 0.8]);
    }
  });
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
  house(s, x, y, k, { width: 1240, height: 172, roof: 80, wall: "#ffd9b0", tiles: AMBER });
  for (let i = 0; i < 14; i++) {
    windowAt(s, x + (40 + i * 86) * k, y - 126 * k, 44 * k, 74 * k);
  }
  clockTower(s, x + 1240 * k, y, k);
  const { scale, small } = s.framing;
  const top = s.y(1.42);
  const edge = s.y(1.16);
  const from = s.x(end - 1000, 1.3);
  s.box([from, top, s.width * 3, edge - top], ["#ece8f7", 1.1]);
  s.box([from, edge, s.width * 3, 8 * scale], ["#cfc9ea", 1.1]);
  s.fillRect(from, edge - 5 * scale, s.width * 3, 3 * scale, AMBER);
  if (!small) {
    radio(s, s.x(end + 412, 1.24), s.y(1.24));
  }
}

function lamp(s: Stage, x: number, y: number, k: number, light: string) {
  s.g.globalAlpha = 0.2 + 0.08 * Math.sin(s.time * 5);
  s.dot(x, y, 40 * k, light, 0);
  s.g.globalAlpha = 1;
  s.box([x - 17 * k, y - 24 * k, 34 * k, 48 * k], [INK, 0], 7 * k);
  s.dot(x, y, 12 * k, light, 0);
  const inner = (30 + 4 * Math.sin(s.time * 5)) * k;
  for (let i = 0; i < 8; i++) {
    const angle = i * 0.785 + 0.39;
    const ray = (radius: number): Point => [x + Math.cos(angle) * radius, y + Math.sin(angle) * radius];
    s.line([ray(inner), ray(inner + 9 * k)], 1.3, light);
  }
}
/** A signal over the track: a lamp and an arm that rises when the change is accepted. */
export function signal(s: Stage, { at, open }: Signal) {
  const z = 1.1;
  const k = s.size(z);
  const x = s.x(at + 204, z);
  const y = s.y(z);
  if (!s.sees(x, 80, 260)) {
    return;
  }
  const top = y - 316 * k;
  const accepted = open > 0.5;
  s.box([x - 5 * k, top, 10 * k, 316 * k], [WHITE]);
  s.box([x - 5 * k, y - 40 * k, 10 * k, 40 * k], [INK, 0]);
  s.line([[x, top + 62 * k], [x - 58 * k, top + 8 * k]], 1.3, INK);
  s.box([x - 214 * k, top, 226 * k, 9 * k], [WHITE], 2);
  s.box([x - 188 * k, top + 9 * k, 4 * k, 14 * k], [INK, 0]);
  lamp(s, x - 186 * k, top + 46 * k, k, accepted ? "#22b67d" : "#ff4a3a");
  s.within(() => {
    s.g.translate(x, top + 92 * k);
    s.g.rotate(open * 0.85);
    s.box([-84 * k, -9 * k, 90 * k, 18 * k], [accepted ? "#22b67d" : RED], 2);
    s.fillRect(-66 * k, -8 * k, 9 * k, 16 * k, WHITE);
  });
}

/** The colour of each board: the place it names. */
export const BOARD_COLORS = { start: BLUE, refused: RED, accepted: GREEN, review: VIOLET, arrival: GREEN } as const;
