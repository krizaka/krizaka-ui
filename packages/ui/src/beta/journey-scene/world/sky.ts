// What is far: the night sky and its stars, the moon that is a record, Mount Royal and its cross, the town's lit windows.
import { BRASS, DUSK, faded, GOLD, HILL, HILL_NEAR, HORIZON, LAMP_LIGHT, NIGHT, seeded, TOWN, WHITE, WINDOW_LIGHT } from "./palette";
import { sprite, type Stage } from "./stage";

/** The draw of the stars and of the town: the same ones after a change of size. */
const SKY_SEED = 4211;

const TAU = 7;
/** How far the hill and the town slide for the road travelled: the hill is the farthest. */
const HILL_SLIDE = 0.022;
const TOWN_SLIDE = 0.055;
/** The longest road a scene travels: the town is drawn once, wide enough for it. */
const LONGEST_ROAD = 9000;

/** A soft round light. */
export function glow(g: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string, share: number) {
  const light = g.createRadialGradient(x, y, 0, x, y, radius);
  light.addColorStop(0, faded(color, share));
  light.addColorStop(0.3, faded(color, share * 0.45));
  light.addColorStop(1, faded(color, 0));
  g.fillStyle = light;
  g.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

/** The sky down to the horizon, its stars and the last light of the day. */
function skyOf({ width, density, framing: { horizon } }: Stage, random: () => number): HTMLCanvasElement {
  return sprite(width * density, (horizon + 10) * density, (g) => {
    g.scale(density, density);
    const fade = g.createLinearGradient(0, 0, 0, horizon + 10);
    fade.addColorStop(0, NIGHT);
    fade.addColorStop(0.55, DUSK);
    fade.addColorStop(0.94, "#2b4a7e");
    fade.addColorStop(1, HORIZON);
    g.fillStyle = fade;
    g.fillRect(0, 0, width, horizon + 10);
    g.fillStyle = WHITE;
    for (let i = 0; i < 46; i++) {
      g.globalAlpha = 0.15 + random() * 0.55;
      g.beginPath();
      g.arc(random() * width, random() * horizon * 0.72, 0.5 + random() * 0.9, 0, TAU);
      g.fill();
    }
    g.globalAlpha = 1;
    g.save();
    g.translate(width / 2, horizon + 10);
    g.scale(1, 0.18);
    glow(g, 0, 0, width * 0.7, "#f2b98a", 0.5);
    g.restore();
  });
}

/** The moon is a record: it turns with the road travelled, and scratches at a refusal. */
const moonSprite = () =>
  sprite(240, 240, (g) => {
    g.translate(120, 120);
    g.beginPath();
    g.arc(0, 0, 108, 0, TAU);
    g.fillStyle = "#f1c766";
    g.fill();
    g.strokeStyle = faded(BRASS, 0.42);
    g.lineWidth = 1.6;
    for (let radius = 44; radius <= 100; radius += 8) {
      g.beginPath();
      g.arc(0, 0, radius, 0, TAU);
      g.stroke();
    }
    for (const [angle, share] of [[-0.42, 0.28], [2.72, 0.22]] as const) {
      g.fillStyle = faded(WHITE, share);
      g.beginPath();
      g.moveTo(0, 0);
      g.arc(0, 0, 108, angle, angle + 0.32);
      g.fill();
    }
    g.beginPath();
    g.arc(0, 0, 34, 0, TAU);
    g.fillStyle = "#1d3654";
    g.fill();
    g.strokeStyle = GOLD;
    g.lineWidth = 3.2;
    g.lineJoin = "round";
    g.beginPath();
    for (const [x, y] of [[-18, 0], [-10, -10], [-2, 10], [6, -10], [14, 10], [20, 0]] as const) {
      g.lineTo(x, y);
    }
    g.stroke();
    g.beginPath();
    g.arc(0, -22, 4.4, 0, TAU);
    g.fillStyle = "#f3ead3";
    g.fill();
  });

interface Building {
  readonly x: number;
  readonly width: number;
  readonly height: number;
}
/** Where the windows of a building stand, floor by floor. */
function panesOf({ x, width, height }: Building): (readonly [number, number])[] {
  const panes: (readonly [number, number])[] = [];
  for (let y = 190 - height + 7; y < 178; y += 9) {
    for (let pane = x + 5; pane < x + width - 6; pane += 8) {
      panes.push([pane, y]);
    }
  }
  return panes;
}
/** One window in five is lit, each with its own strength. */
function lightWindows(g: CanvasRenderingContext2D, building: Building, random: () => number) {
  for (const [pane, y] of panesOf(building)) {
    if (random() < 0.2) {
      g.globalAlpha = 0.45 + random() * 0.5;
      g.fillRect(pane, y, 3, 4);
    }
  }
  g.globalAlpha = 1;
}
/** The town, drawn once on a long strip: low at its ends, tall at its heart, a few windows lit. */
function townOf(s: Stage, random: () => number): HTMLCanvasElement {
  const length = s.width + LONGEST_ROAD * TOWN_SLIDE + 80;
  const tall = s.framing.small ? 0.62 : 1;
  const buildings: Building[] = [];
  for (let x = -20; x < length; ) {
    const width = 26 + random() * 40;
    const heart = Math.exp(-(((x - length * 0.55) / 330) ** 2));
    buildings.push({ x, width, height: (26 + random() * 44 + heart * (40 + random() * 60)) * tall });
    x += width + random() * 10;
  }
  return sprite(length * s.density, 190 * s.density, (g) => {
    g.scale(s.density, s.density);
    for (const { x, width, height } of buildings) {
      g.fillStyle = TOWN;
      g.fillRect(x, 190 - height, width, height);
      g.fillStyle = WINDOW_LIGHT;
      lightWindows(g, { x, width, height }, random);
    }
  });
}

/** Mount Royal, two rounded backs, and the cross that is lit at night. */
function hill(s: Stage) {
  const { horizon, small } = s.framing;
  const k = small ? 0.6 : 1;
  const base = horizon + 10;
  const left = s.width * 0.42 - s.at * HILL_SLIDE;
  const back = (rise: number, fill: string) => {
    s.g.beginPath();
    s.g.moveTo(left - 640 * k, base);
    s.g.bezierCurveTo(left - 400 * k, base - 24 * k, left - 220 * k, base - rise * k, left, base - (rise + 10) * k);
    s.g.bezierCurveTo(left + 180 * k, base - (rise + 16) * k, left + 310 * k, base - rise * 0.5 * k, left + 490 * k, base - rise * 0.34 * k);
    s.g.bezierCurveTo(left + 680 * k, base - 50 * k, left + 900 * k, base - 36 * k, left + 1180 * k, base);
    s.g.closePath();
    s.g.fillStyle = fill;
    s.g.fill();
  };
  // The summit stays under the headline of the scene: the cross never falls into its letters.
  back(138, HILL);
  back(100, HILL_NEAR);
  const top = base - 148 * k;
  glow(s.g, left, top - 14 * k, 24 * k, LAMP_LIGHT, 0.55);
  s.line([[left, top], [left, top - 29 * k]], 2.4 * k, LAMP_LIGHT);
  s.line([[left - 9 * k, top - 20 * k], [left + 9 * k, top - 20 * k]]);
}

/** Everything behind the houses, made once and drawn at each frame. `turn` is how far the moon has turned, in radians. */
export function skyline(s: Stage) {
  const moon = moonSprite();
  let sky = skyOf(s, seeded(SKY_SEED));
  let town = townOf(s, seeded(SKY_SEED + 1));
  return {
    fit: () => {
      sky = skyOf(s, seeded(SKY_SEED));
      town = townOf(s, seeded(SKY_SEED + 1));
    },
    draw: (turn: number) => {
      const { small, horizon, track } = s.framing;
      s.g.drawImage(sky, 0, 0, s.width, horizon + 10);
      const radius = small ? 34 : 54;
      const x = s.width * (small ? 0.8 : 0.78);
      const y = small ? 58 : 98;
      glow(s.g, x, y, radius * 1.95, GOLD, 0.45);
      s.within(() => {
        s.g.translate(x, y);
        s.g.rotate(turn);
        s.g.drawImage(moon, -radius, -radius, radius * 2, radius * 2);
      });
      hill(s);
      s.g.drawImage(town, -s.at * TOWN_SLIDE - 20, horizon + 10 - 190, town.width / s.density, 190);
      const snow = s.g.createLinearGradient(0, horizon + 10, 0, s.height);
      snow.addColorStop(0, "#c3d3ea");
      snow.addColorStop(Math.min(0.9, (track - horizon) / Math.max(1, s.height - horizon)), "#a9bfde");
      snow.addColorStop(1, "#8ea8cf");
      s.g.fillStyle = snow;
      s.g.fillRect(0, horizon + 10, s.width, s.height);
      s.fillRect(0, horizon + 10, s.width, 2, faded("#e6eefb", 0.7));
    },
  };
}
