// The fields the road goes through: trees, a village, the road and its cars, the wires, and the fence in front.
import { clamp } from "../../../media";
import { AMBER, GLASS, HAZE, INK, mix, PINK, TEAL, VIOLET, WHITE, WOOD } from "./palette";
import { type Point, sprite, type Stage } from "./stage";

const TINTS = ["#2f9c95", "#3f8f7c", "#4ba3a6", "#5d86b8", "#8b7ccf"];
const HAZES = [0, 0.2, 0.4, 0.58, 0.72];

function path(g: CanvasRenderingContext2D, points: readonly Point[]) {
  g.beginPath();
  for (const [x, y] of points) {
    g.lineTo(x, y);
  }
  g.closePath();
}
/** One tier of a pine: the leaf, its shade, its snow, its outline. */
function tier(g: CanvasRenderingContext2D, [y, half, height]: readonly [number, number, number], tint: (color: string) => string, color: string) {
  const foot = y + height;
  const leaf: Point[] = [[110, y], [110 + half, foot], [110 + half * 0.5, foot - 9], [110, foot + 3], [110 - half * 0.5, foot - 9], [110 - half, foot]];
  path(g, leaf);
  g.fillStyle = tint(color);
  g.fill();
  path(g, [[110, y], [110 + half, foot], [110 + half * 0.5, foot - 9], [110 + half * 0.16, foot]]);
  g.fillStyle = tint(mix(color, "#1c2c55", 0.3));
  g.fill();
  const snow = 0.46;
  path(g, [[110, y], [110 + half * snow, y + height * snow], [110 + half * 0.24, y + height * 0.36], [110 + half * 0.04, y + height * 0.5], [110 - half * 0.22, y + height * 0.37], [110 - half * snow, y + height * snow]]);
  g.fillStyle = WHITE;
  g.fill();
  path(g, leaf);
  g.stroke();
}
const pine = (color: string, n: number, haze: number) =>
  sprite(220, 360, (g) => {
    const tint = (value: string) => mix(value, HAZE, haze);
    const spread = 64 + (n % 3) * 9;
    const tiers = 4 + (n % 2);
    g.lineJoin = "round";
    g.lineWidth = 3.6;
    g.strokeStyle = mix(INK, HAZE, haze * 0.9);
    g.fillStyle = tint("#a7785a");
    g.fillRect(103, 312, 14, 42);
    g.strokeRect(103, 312, 14, 42);
    for (let i = tiers - 1; i >= 0; i--) {
      const share = i / (tiers - 1);
      tier(g, [18 + share * 190, 26 + share * spread, 92 + share * 20], tint, color);
    }
  });

interface Tree {
  x: number;
  z: number;
  kind: number;
  size: number;
}
/** The trees, sown once: groves that thin out, none in front of a stop, none on the road. */
function sow(random: () => number, stops: readonly number[]): Tree[] {
  const end = stops.at(-1)!;
  const trees = Array.from({ length: 430 }, (_, i) => {
    const z = 1.55 + random() ** 1.5 * 9;
    const x = -900 * z + random() * (end + 1800 * z);
    const grove = Math.sin(x / 310 + z * 1.7) + Math.sin(x / 97 + z);
    const hidesStop = z < 2.2 && stops.some((stop) => Math.abs(x - stop) < 760);
    const onRoad = z > 2.1 && z < 3.3;
    const keep = !hidesStop && !onRoad && !(z < 2.1 && random() < 0.55) && grove >= -0.15;
    return keep ? { x, z, kind: i % 5, size: 0.8 + random() * 0.5 } : null;
  });
  return trees.filter((tree) => tree !== null).sort((a, b) => b.z - a.z);
}

const ROOF_INK = "#5d6791";
function village(s: Stage) {
  const z = 9;
  const y = s.y(z);
  const k = s.framing.scale * 0.5;
  for (const place of [900, 3900]) {
    const left = s.x(place, z);
    if (!s.sees(left, 200, 200)) {
      continue;
    }
    for (let i = 0; i < 6; i++) {
      const x = left + (i * 47 - 130) * k;
      const height = (24 + ((i * 7) % 11)) * k * 1.2;
      s.box([x, y - height, 38 * k, height], [["#ffd9b0", "#f7b9c8", "#bfe3df"][i % 3]!, 0.9, ROOF_INK]);
      s.shape([[x - 4 * k, y - height], [x + 19 * k, y - height - 21 * k], [x + 42 * k, y - height]], WHITE, 0.9, ROOF_INK);
      s.box([x + 14 * k, y - height * 0.7, 9 * k, 9 * k], [AMBER, 0.7, ROOF_INK]);
    }
    s.box([left + 166 * k, y - 74 * k, 24 * k, 74 * k], ["#d6cff2", 0.9, ROOF_INK]);
    s.shape([[left + 162 * k, y - 74 * k], [left + 178 * k, y - 128 * k], [left + 194 * k, y - 74 * k]], WHITE, 0.9, ROOF_INK);
  }
}

interface Car {
  from: number;
  speed: number;
  z: number;
  color: string;
  bus: boolean;
}
const CARS: readonly Car[] = [
  { from: 250, speed: 235, z: 2.45, color: PINK, bus: false },
  { from: 1500, speed: 190, z: 2.45, color: AMBER, bus: true },
  { from: 900, speed: -260, z: 2.8, color: TEAL, bus: false },
];
function busBody(s: Stage, color: string, line: number) {
  s.box([-78, -66, 156, 58], [color, line], 8);
  for (let i = 0; i < 5; i++) {
    s.box([-70 + i * 27, -58, 21, 20], [GLASS, line * 0.8], 2);
  }
  s.box([65, -58, 11, 26], [GLASS, line * 0.8], 2);
  s.zigzag([-76, -30, 138, 11], 12, VIOLET, 4);
}
function carBody(s: Stage, color: string, line: number) {
  s.shape([[-36, -31], [-24, -54], [12, -54], [33, -31]], color, line);
  s.shape([[-27, -33], [-19, -49], [-4, -49], [-4, -33]], GLASS, line * 0.8);
  s.shape([[2, -33], [2, -49], [10, -49], [24, -33]], GLASS, line * 0.8);
  s.box([-52, -33, 104, 25], [color, line], 6);
  s.fillRect(-49, -22, 98, 3.4, WHITE);
}
function vehicle(s: Stage, { from, speed, z, color, bus }: Car) {
  const REACH = 1700;
  const place = s.at + ((((from + speed * s.time - s.at) % (2 * REACH)) + 3 * REACH) % (2 * REACH)) - REACH;
  const x = s.x(place, z);
  if (!s.sees(x, 160, 160)) {
    return;
  }
  const size = s.size(z) * 1.3;
  const line = 1.15 / size;
  s.within(() => {
    s.g.translate(x, s.y(z));
    s.g.scale(speed < 0 ? -size : size, size);
    s.shadow(0, 1, bus ? 84 : 58, 6, "rgba(60,70,120,.22)");
    const body = bus ? busBody : carBody;
    body(s, color, line);
    s.dot(bus ? 74 : 48, -23, 3.4, "#fff6cf", line * 0.7);
    for (const wheel of bus ? [-48, 46] : [-31, 31]) {
      s.dot(wheel, -9, 11, INK, 0);
      s.dot(wheel, -9, 5, WHITE, 0);
    }
  });
}
function road(s: Stage) {
  const top = s.y(2.9);
  const bottom = s.y(2.35);
  s.fillRect(0, top, s.width, bottom - top, "#c3cbe0");
  s.fillRect(0, top - 1, s.width, 1, INK);
  s.fillRect(0, bottom, s.width, 1.2, INK);
  const z = 2.62;
  for (let x = Math.floor((s.at - 1900) / 150) * 150; x < s.at + 1900; x += 150) {
    s.fillRect(s.x(x, z), s.y(z) - 1, 62 * s.size(z), 2, WHITE);
  }
  for (const car of CARS) {
    vehicle(s, car);
  }
}

/** The fields, sown once and drawn at each frame: the far trees, the road, the near trees. */
export function fields(s: Stage, stops: readonly number[], random: () => number) {
  const pines = HAZES.map((haze) => TINTS.map((color, n) => pine(color, n, haze)));
  const trees = sow(random, stops);
  const plant = ({ x: place, z, kind, size }: Tree) => {
    const x = s.x(place, z);
    if (!s.sees(x, 120, 120)) {
      return;
    }
    const k = (s.framing.scale * size * 0.58) / z;
    const y = s.y(z);
    s.shadow(x + 26 * k, y, 92 * k, 11 * k, "rgba(92,108,170,.18)");
    s.g.drawImage(pines[clamp(Math.floor((z - 1.4) / 1.9), 0, 4)]![kind]!, x - 110 * k, y - 352 * k, 220 * k, 360 * k);
  };
  const far = trees.filter((tree) => tree.z >= 2.7);
  const near = trees.filter((tree) => tree.z < 2.7);
  return () => {
    village(s);
    far.forEach(plant);
    road(s);
    near.forEach(plant);
  };
}

/** The wires along the track. */
export function wires(s: Stage) {
  const z = 1.42;
  const GAP = 430;
  const k = s.size(z);
  const y = s.y(z);
  const top = y - (s.framing.small ? 330 : 300) * k;
  const first = Math.floor((s.at - 1500) / GAP);
  for (let i = first; i < first + 9; i++) {
    const x = s.x(i * GAP + 190, z);
    const next = s.x((i + 1) * GAP + 190, z);
    s.g.strokeStyle = "rgba(38,48,74,.6)";
    s.g.lineWidth = 0.9;
    for (const side of [-20 * k, 20 * k]) {
      s.g.beginPath();
      s.g.moveTo(x + side, top + 12 * k);
      s.g.quadraticCurveTo((x + next) / 2 + side, top + 52 * k, next + side, top + 12 * k);
      s.g.stroke();
    }
  }
  for (let i = first; i < first + 9; i++) {
    const x = s.x(i * GAP + 190, z);
    if (!s.sees(x, 60, 60)) {
      continue;
    }
    s.box([x - 3.5 * k, top, 7 * k, y - top], [WOOD, 1.1]);
    s.box([x - 29 * k, top + 14 * k, 58 * k, 6 * k], [WOOD, 1.1]);
    for (const side of [-20, 20]) {
      s.box([x + (side - 3) * k, top + 6 * k, 6 * k, 8 * k], [WHITE, 0.9], 2 * k);
    }
  }
}

/** The fence and the snow in front of everything. */
export function foreground(s: Stage) {
  const z = 0.7;
  const k = s.size(z);
  const y = s.y(z);
  const GAP = 170;
  for (const height of [38, 22]) {
    s.box([-4, y - height * k, s.width + 8, 3 * k], [WHITE, 1.1]);
  }
  for (let place = Math.floor((s.at - 1100) / GAP) * GAP; place < s.at + 1100; place += GAP) {
    const x = s.x(place, z);
    if (s.sees(x, 20, 20)) {
      s.shape([[x - 4 * k, y + 8], [x - 4 * k, y - 46 * k], [x, y - 53 * k], [x + 4 * k, y - 46 * k], [x + 4 * k, y + 8]], WHITE, 1.2);
    }
  }
  const bank: Point[] = [[-4, s.height + 4]];
  for (let x = -4; x <= s.width + 20; x += 20) {
    const u = (x + s.at * k) / 60;
    bank.push([x, y + 2 - Math.sin(u) * 3 - Math.sin(u * 2.7) * 2]);
  }
  bank.push([s.width + 20, s.height + 4]);
  s.shape(bank, "#fdfdfc", 1, "rgba(38,48,74,.45)");
}
