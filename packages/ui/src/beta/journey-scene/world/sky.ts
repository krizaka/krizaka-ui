// What is far: the printed sky, the turning sun, the clouds, the ridges.
import { INK, PINK, WHITE } from "./palette";
import { type Point, sprite, type Stage } from "./stage";

const TAU = 7;
const DOTS = 9;

/** The sky: a flat fade and a printer's screen that dies out towards the horizon. */
export function skyOf({ width, density, framing: { horizon } }: Stage): HTMLCanvasElement {
  return sprite(width * density, (horizon + 4) * density, (g) => {
    g.scale(density, density);
    const fade = g.createLinearGradient(0, 0, 0, horizon);
    fade.addColorStop(0, "#bfe0ee");
    fade.addColorStop(0.62, "#e6f1f1");
    fade.addColorStop(1, "#ffe6d3");
    g.fillStyle = fade;
    g.fillRect(0, 0, width, horizon + 4);
    g.fillStyle = "#8cc6df";
    const depth = horizon * 0.62;
    for (let row = 0; row * DOTS * 0.5 < depth; row++) {
      dotRow(g, row, width, depth);
    }
  });
}
function dotRow(g: CanvasRenderingContext2D, row: number, width: number, depth: number) {
  const y = row * DOTS * 0.5;
  const radius = 2.1 * (1 - y / depth);
  if (radius < 0.35) {
    return;
  }
  for (let x = row % 2 ? DOTS / 2 : 0; x < width + DOTS; x += DOTS) {
    g.beginPath();
    g.arc(x, y, radius, 0, TAU);
    g.fill();
  }
}

/** The sun is a record: it turns with the road travelled. */
export const sunSprite = () =>
  sprite(460, 460, (g) => {
    const disc = (radius: number, fill: string) => {
      g.beginPath();
      g.arc(0, 0, radius, 0, TAU);
      g.fillStyle = fill;
      g.fill();
      g.strokeStyle = INK;
      g.lineWidth = 2.6;
      g.stroke();
    };
    g.translate(230, 230);
    disc(222, "#ffc45a");
    g.strokeStyle = "rgba(190,96,30,.42)";
    g.lineWidth = 1.8;
    for (let radius = 92; radius < 214; radius += 10) {
      g.beginPath();
      g.arc(0, 0, radius, 0, TAU);
      g.stroke();
    }
    g.fillStyle = "rgba(255,255,255,.42)";
    for (const angle of [-0.95, 2.2]) {
      g.beginPath();
      g.moveTo(0, 0);
      g.arc(0, 0, 214, angle, angle + 0.34);
      g.fill();
    }
    disc(74, PINK);
    g.strokeStyle = WHITE;
    g.lineWidth = 6;
    g.beginPath();
    for (let i = 0; i <= 6; i++) {
      g.lineTo(-48 + i * 16, 36 + (i % 2 ? -9 : 9));
    }
    g.stroke();
    disc(10, WHITE);
  });

const PUFFS: readonly (readonly (readonly [number, number, number])[])[] = [
  [[80, 116, 30], [132, 96, 42], [204, 72, 54], [276, 100, 42], [326, 118, 28]],
  [[90, 112, 34], [150, 82, 50], [222, 92, 44], [290, 106, 38]],
];
/** Two clouds, flat, with a fine outline and a level base. */
export const cloudSprites = () =>
  PUFFS.map((puffs) =>
    sprite(420, 170, (g) => {
      const left = puffs[0]![0];
      const span = puffs.at(-1)![0] - left;
      const cloud = (grow: number, fill: string) => {
        g.fillStyle = fill;
        for (const [x, y, radius] of puffs) {
          g.beginPath();
          g.arc(x, y, radius + grow, 0, TAU);
          g.fill();
        }
        g.fillRect(left, 116 - grow, span, 30 + grow * 2);
      };
      g.beginPath();
      g.rect(0, 0, 420, 146);
      g.clip();
      cloud(2, "#7fa9c4");
      cloud(0, WHITE);
      g.fillStyle = "#7fa9c4";
      g.fillRect(left - 28, 143.6, span + 56, 2.4);
      const [x, y, radius] = puffs[2]!;
      g.lineWidth = 2.2;
      g.lineCap = "round";
      g.strokeStyle = "#a9c6da";
      g.beginPath();
      g.arc(x, y, radius - 14, -2.2, -1.1);
      g.stroke();
    }),
  );

/** The shade of the ridges: fine slanted lines. */
export const hatchSprite = () =>
  sprite(12, 12, (g) => {
    g.strokeStyle = "rgba(62,58,130,.34)";
    g.lineWidth = 1.2;
    g.beginPath();
    for (const shift of [-6, 0, 6]) {
      g.moveTo(-2 + shift, 14 + shift);
      g.lineTo(14 + shift, -2 + shift);
    }
    g.stroke();
  });

/** A number that belongs to a place: the same peak each time the road passes it. */
const fixed = (place: number, salt: number) => {
  const v = Math.sin(place * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

function peak(s: Stage, hatch: CanvasPattern | null, front: boolean, i: number) {
  const { small, horizon } = s.framing;
  const gap = small ? 120 : 190;
  const base = horizon + 8;
  const x = i * gap + fixed(i, 1) * 50 - s.at * 0.035;
  const height = (front ? 62 : 96) * (small ? 0.62 : 1) * (0.75 + fixed(i, 2) * 0.6);
  const half = gap * (0.9 + fixed(i, 3) * 0.35);
  const top = x + (fixed(i, 4) - 0.5) * 30;
  const y = base - height;
  const snow = 0.34;
  s.shape([[x - half, base], [top, y], [x + half, base]], front ? "#cfc9ef" : "#dcd9f4", 0);
  s.shape([[top, y], [x + half, base], [top + half * 0.12, base], [top - half * 0.06, y + height * 0.5]], front ? "#aaa3df" : "#c0bbe8", 0);
  if (hatch) {
    s.g.fillStyle = hatch;
    s.g.fill();
  }
  const foot = y + height * snow;
  const cap: Point[] = [[top, y], [top + (x + half - top) * snow, foot], [top + half * 0.16, y + height * 0.25], [top + half * 0.04, y + height * 0.42], [top - half * 0.12, y + height * 0.27], [top + (x - half - top) * snow, foot]];
  s.shape(cap, WHITE, 0);
  s.line([[x - half, base], [top, y], [x + half, base]], 1.1, "#6a679f");
}

function ridge(s: Stage, hatch: CanvasPattern | null) {
  const gap = s.framing.small ? 120 : 190;
  const seen = s.at * 0.035;
  const from = Math.floor(seen / gap) - 2;
  const places = Array.from({ length: Math.ceil(s.width / gap) + 5 }, (_, i) => from + i);
  for (const front of [false, true]) {
    for (const i of places.filter((place) => Math.abs(place % 2) === (front ? 1 : 0))) {
      peak(s, hatch, front, i);
    }
  }
  const base = s.framing.horizon + 8;
  const shift = s.at * 0.075;
  const STEP = 15;
  for (let i = Math.floor(shift / STEP) - 1; i < (shift + s.width) / STEP + 1; i++) {
    const x = i * STEP - shift;
    s.shape([[x - 9, base + 3], [x, base - 13 - fixed(i, 7) * 17], [x + 9, base + 3]], fixed(i, 9) > 0.8 ? "#b7b0e3" : "#a9d0d3", 0.8, "#6f93a6");
  }
}

/** Everything behind the fields, made once and drawn at each frame. */
export function skyline(s: Stage, random: () => number) {
  const sun = sunSprite();
  const clouds = cloudSprites();
  const drift = Array.from({ length: 5 }, (_, i) => ({ x: i * 410 + random() * 160, y: 0.12 + random() * 0.42, size: 0.55 + random() * 0.45, kind: i % 2 }));
  const hatch = s.g.createPattern(hatchSprite(), "repeat");
  let sky = skyOf(s);
  return {
    fit: () => {
      sky = skyOf(s);
    },
    draw: () => {
      const { small, horizon } = s.framing;
      s.g.drawImage(sky, 0, 0, s.width, horizon + 4);
      const radius = small ? 74 : 122;
      s.within(() => {
        s.g.translate(s.width * (small ? 0.74 : 0.8), horizon - radius * 0.42);
        s.g.rotate(s.at / 420);
        s.g.drawImage(sun, -radius, -radius, radius * 2, radius * 2);
      });
      const LOOP = 2050;
      for (const cloud of drift) {
        const x = ((((cloud.x - s.at * 0.05 - s.time * 5) % LOOP) + LOOP) % LOOP) - 420;
        const size = cloud.size * (small ? 0.5 : 0.8);
        s.g.drawImage(clouds[cloud.kind]!, x, cloud.y * horizon * 0.62 + 16, 420 * size, 170 * size);
      }
      ridge(s, hatch);
      const snow = s.g.createLinearGradient(0, horizon, 0, s.height);
      snow.addColorStop(0, "#e3edf4");
      snow.addColorStop(0.35, "#f3f7fa");
      snow.addColorStop(1, "#fdfdfc");
      s.g.fillStyle = snow;
      s.g.fillRect(0, horizon + 8, s.width, s.height);
      s.fillRect(0, horizon + 8, s.width, 1, "#6a7fa0");
    },
  };
}
