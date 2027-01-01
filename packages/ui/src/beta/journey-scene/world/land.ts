// What the road goes through at night: pines under the snow, a street of triplexes with their outside stairs, the wires,
// and the fence in front.
import { clamp } from "../../../media";
import { faded, fixed, HILL_NEAR, INK, mix, PANE, SNOW, STEEL, WALL, WALL_EDGE, WINDOW_LIGHT } from "./palette";
import { type Point, sprite, type Stage } from "./stage";

const TINTS = ["#1c3a63", "#1a3358", "#21406b"];
const HAZES = [0, 0.3, 0.55];

function path(g: CanvasRenderingContext2D, points: readonly Point[]) {
  g.beginPath();
  for (const [x, y] of points) {
    g.lineTo(x, y);
  }
  g.closePath();
}
/** One tier of a pine: the leaf and its snow. */
function tier(g: CanvasRenderingContext2D, [y, half, height]: readonly [number, number, number], color: string, snow: string) {
  const foot = y + height;
  path(g, [[110, y], [110 + half, foot], [110 + half * 0.5, foot - 9], [110, foot + 3], [110 - half * 0.5, foot - 9], [110 - half, foot]]);
  g.fillStyle = color;
  g.fill();
  const share = 0.46;
  path(g, [[110, y], [110 + half * share, y + height * share], [110 + half * 0.24, y + height * 0.36], [110 + half * 0.04, y + height * 0.5], [110 - half * 0.22, y + height * 0.37], [110 - half * share, y + height * share]]);
  g.fillStyle = snow;
  g.fill();
}
const pine = (color: string, n: number, haze: number) =>
  sprite(220, 360, (g) => {
    const spread = 64 + (n % 3) * 9;
    const tiers = 4 + (n % 2);
    g.fillStyle = mix(INK, HILL_NEAR, haze);
    g.fillRect(104, 312, 12, 42);
    for (let i = tiers - 1; i >= 0; i--) {
      const share = i / (tiers - 1);
      tier(g, [18 + share * 190, 26 + share * spread, 92 + share * 20], mix(color, HILL_NEAR, haze), mix("#c9d8ee", HILL_NEAR, haze * 0.7));
    }
  });

interface Tree {
  x: number;
  z: number;
  kind: number;
  size: number;
}
/** The trees, sown once behind the street: groves that thin out. */
function sow(random: () => number, stops: readonly number[]): Tree[] {
  const end = stops.at(-1)!;
  const trees = Array.from({ length: 260 }, (_, i) => {
    const z = 2.7 + random() ** 1.5 * 7;
    const x = -900 * z + random() * (end + 1800 * z);
    const grove = Math.sin(x / 310 + z * 1.7) + Math.sin(x / 97 + z);
    return grove >= -0.15 ? { x, z, kind: i % 3, size: 0.8 + random() * 0.5 } : null;
  });
  return trees.filter((tree) => tree !== null).sort((a, b) => b.z - a.z);
}

const FLOORS = 3;
/** The balcony under a floor whose windows start at `y`: its slab, its snow and its railing. */
function balcony(g: CanvasRenderingContext2D, y: number) {
  g.fillStyle = WALL_EDGE;
  g.fillRect(34, y + 60, 192, 5);
  g.fillStyle = SNOW;
  g.fillRect(34, y + 57, 192, 3);
  g.strokeStyle = WALL_EDGE;
  g.lineWidth = 2;
  for (let x = 38; x <= 222; x += 14) {
    g.beginPath();
    g.moveTo(x, y + 38);
    g.lineTo(x, y + 60);
    g.stroke();
  }
  g.strokeRect(34, y + 38, 192, 1);
}
/** A triplex of Montréal, seen from the street: three floors, a cornice, balconies and the stair that climbs outside. */
const triplex = (n: number) =>
  sprite(260, 330, (g) => {
    const lit = (floor: number, bay: number) => fixed(n * 7 + floor, bay) < 0.42;
    g.fillStyle = [WALL, "#14284f", "#0f2045"][n % 3]!;
    g.fillRect(20, 60, 220, 270);
    g.fillStyle = WALL_EDGE;
    g.fillRect(12, 50, 236, 12);
    g.fillStyle = SNOW;
    g.fillRect(12, 44, 236, 7);
    for (let floor = 0; floor < FLOORS; floor++) {
      const y = 84 + floor * 84;
      for (let bay = 0; bay < 3; bay++) {
        const door = bay === 1;
        g.fillStyle = lit(floor, bay) ? WINDOW_LIGHT : PANE;
        g.fillRect(46 + bay * 66, y, 36, door ? 60 : 44);
      }
      if (floor < FLOORS - 1) {
        balcony(g, y);
      }
    }
    // The outside stair, from the street to the first balcony.
    g.strokeStyle = STEEL;
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(n % 2 ? 236 : 24, 328);
    g.lineTo(n % 2 ? 150 : 110, 228);
    g.stroke();
    g.strokeStyle = faded(STEEL, 0.6);
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(n % 2 ? 236 : 24, 304);
    g.lineTo(n % 2 ? 150 : 110, 204);
    g.stroke();
  });

/** The street: a house every `GAP`, some places left empty so the hill shows. */
const GAP = 300;
function street(s: Stage, houses: readonly HTMLCanvasElement[]) {
  const z = 2.05;
  const k = s.size(z) * 1.05;
  const y = s.y(z);
  for (let i = Math.floor((s.at - 2600) / GAP); i < (s.at + 2600) / GAP; i++) {
    const x = s.x(i * GAP, z);
    if (fixed(i, 3) < 0.22 || !s.sees(x, 300 * k, 300 * k)) {
      continue;
    }
    s.g.drawImage(houses[Math.floor(fixed(i, 5) * houses.length)]!, x - 130 * k, y - 328 * k, 260 * k, 330 * k);
  }
}

/** The land, sown once and drawn at each frame: the far trees, then the street. */
export function fields(s: Stage, stops: readonly number[], random: () => number) {
  const pines = HAZES.map((haze) => TINTS.map((color, n) => pine(color, n, haze)));
  const houses = [0, 1, 2, 3].map(triplex);
  const trees = sow(random, stops);
  return () => {
    for (const { x: place, z, kind, size } of trees) {
      const x = s.x(place, z);
      if (s.sees(x, 120, 120)) {
        const k = (s.framing.scale * size * 0.58) / z;
        s.g.drawImage(pines[clamp(Math.floor((z - 2.7) / 2.4), 0, 2)]![kind]!, x - 110 * k, s.y(z) - 352 * k, 220 * k, 360 * k);
      }
    }
    street(s, houses);
  };
}

/** The wires along the track. */
export function wires(s: Stage) {
  const z = 1.42;
  const SPAN = 430;
  const k = s.size(z);
  const y = s.y(z);
  const top = y - (s.framing.small ? 330 : 300) * k;
  const first = Math.floor((s.at - 1500) / SPAN);
  for (let i = first; i < first + 9; i++) {
    const x = s.x(i * SPAN + 190, z);
    const next = s.x((i + 1) * SPAN + 190, z);
    s.g.strokeStyle = faded(STEEL, 0.45);
    s.g.lineWidth = 0.9;
    for (const side of [-20 * k, 20 * k]) {
      s.g.beginPath();
      s.g.moveTo(x + side, top + 12 * k);
      s.g.quadraticCurveTo((x + next) / 2 + side, top + 52 * k, next + side, top + 12 * k);
      s.g.stroke();
    }
    if (s.sees(x, 60, 60)) {
      s.fillRect(x - 3 * k, top, 6 * k, y - top, INK);
      s.fillRect(x - 29 * k, top + 14 * k, 58 * k, 5 * k, INK);
    }
  }
}

/** The fence and the snow in front of everything. */
export function foreground(s: Stage) {
  const z = 0.7;
  const k = s.size(z);
  const y = s.y(z);
  const SPAN = 170;
  for (const height of [38, 22]) {
    s.fillRect(-4, y - height * k, s.width + 8, 3 * k, INK);
  }
  for (let place = Math.floor((s.at - 1100) / SPAN) * SPAN; place < s.at + 1100; place += SPAN) {
    const x = s.x(place, z);
    if (s.sees(x, 20, 20)) {
      s.shape([[x - 4 * k, y + 8], [x - 4 * k, y - 46 * k], [x, y - 53 * k], [x + 4 * k, y - 46 * k], [x + 4 * k, y + 8]], INK, 0);
      s.fillRect(x - 4 * k, y - 50 * k, 8 * k, 3 * k, SNOW);
    }
  }
  const bank: Point[] = [[-4, s.height + 4]];
  for (let x = -4; x <= s.width + 20; x += 20) {
    const u = (x + s.at * k) / 60;
    bank.push([x, y + 2 - Math.sin(u) * 3 - Math.sin(u * 2.7) * 2]);
  }
  bank.push([s.width + 20, s.height + 4]);
  s.shape(bank, "#dfe8f6", 0);
}
