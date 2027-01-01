// The track and the train: a wagon that carries the change, and its engine, its lamp lit.
import { clamp } from "../../../media";
import { ARM, BRASS, CREAM, ENGINE, faded, GOLD, INK, LAMP_LIGHT, SLEEPER, SNOW, STEEL, WINDOW_LIGHT } from "./palette";
import type { Stage } from "./stage";

/** The small jolt of the rails, as the train rolls. */
export const jolt = (s: Stage) => (s.speed > 30 ? Math.sin(s.at / 34) * 0.9 : 0);
/** Where the wheels touch the rail. */
// @fixed: a depth of the drawing itself, not a setting
export const RAIL = 0.955;

export function track(s: Stage) {
  const top = s.y(1.16);
  const bottom = s.y(0.86) + 8;
  s.fillRect(0, top, s.width, bottom - top, "#b9c9e2");
  const GAP = 40;
  for (let place = Math.floor((s.at - 1400) / GAP) * GAP; place < s.at + 1400; place += GAP) {
    const far = s.x(place, 1.11);
    if (s.sees(far, 80, 60)) {
      s.shape([[far, s.y(1.11)], [s.x(place + 15, 1.11), s.y(1.11)], [s.x(place + 15, 0.9), s.y(0.9)], [s.x(place, 0.9), s.y(0.9)]], SLEEPER, 0);
    }
  }
  for (const z of [1.06, 0.95]) {
    s.box([-4, s.y(z) - 2, s.width + 8, 4.5 * s.framing.scale], [STEEL, 1, INK]);
  }
}

function wheel(s: Stage, line: number, x: number, [radius, color, spokes]: readonly [number, string, number]) {
  s.dot(x, -radius, radius, INK, line * 1.3);
  s.dot(x, -radius, radius - 4, color, 0);
  s.within(() => {
    s.g.translate(x, -radius);
    s.g.rotate(s.at / radius);
    for (let i = 0; i < spokes; i++) {
      s.g.rotate((Math.PI * 2) / spokes);
      s.line([[0, 0], [0, radius - 5]], 1.8, INK);
    }
  });
  s.dot(x, -radius, radius * 0.2, INK, 0);
}

function wagon(s: Stage, line: number, bob: number) {
  const length = s.framing.wagon;
  s.box([-16, -38, 26, 6], [INK, 0]);
  for (const x of [-length + 40, -length + 78, -88, -50]) {
    wheel(s, line, x, [15, STEEL, 5]);
  }
  s.box([-length, -54 + bob, length - 6, 20], [CREAM, line], 2);
  s.clipped(-length + 1, -53 + bob, length - 8, 18, () => {
    s.zigzag([-length - 4, -49 + bob, length + 4, 10], 30, BRASS, 2.4);
  });
}

function boiler(s: Stage, line: number) {
  s.box([0, -46, 164, 14], [INK, 0], 2);
  s.box([162, -47, 8, 24], [ARM, line], 1);
  s.shape([[142, -30], [172, -8], [142, -8]], GOLD, line);
  s.box([72, -116, 74, 70], [ENGINE, line], 4);
  s.box([142, -119, 24, 73], [INK, line], [3, 8, 8, 3]);
  s.clipped(73, -115, 68, 68, () => s.zigzag([66, -90, 90, 20], 5, GOLD, 4));
  s.fillRect(77, -112, 60, 2, faded(SNOW, 0.5));
  s.box([90, -134, 22, 18], [GOLD, line], [10, 10, 0, 0]);
  s.shape([[145, -118], [141, -158], [163, -158], [159, -118]], ENGINE, line);
  s.box([138, -167, 28, 9], [GOLD, line], 2);
}
function cab(s: Stage, line: number) {
  s.box([4, -166, 70, 120], [ENGINE, line], 3);
  s.box([11, -156, 56, 62], [WINDOW_LIGHT, line], 4);
  s.box([12, -84, 54, 30], ["#173059", line], 2);
  s.clipped(13, -83, 52, 28, () => s.zigzag([6, -76, 70, 13], 5, GOLD, 3));
  s.box([-6, -178, 90, 12], [INK, line], 5);
  s.box([-3, -184, 84, 7], [SNOW, 0], 4);
  const beam = s.g.createLinearGradient(175, 0, 420, 0);
  beam.addColorStop(0, faded(LAMP_LIGHT, 0.5));
  beam.addColorStop(1, faded(LAMP_LIGHT, 0));
  s.shape([[175, -101], [420, -150], [420, -30], [175, -95]], beam as unknown as string, 0);
  s.dot(168, -98, 7, LAMP_LIGHT, line);
}
function rods(s: Stage) {
  const angle = s.at / 23 + 1.57;
  const x = Math.cos(angle) * 12;
  const y = Math.sin(angle) * 12;
  s.g.lineCap = "round";
  for (const [ink, width] of [[INK, 6.4], [STEEL, 3.6]] as const) {
    s.line([[34 + x, -23 + y], [86 + x, -23 + y], [138, -30]], width, ink);
  }
  s.g.lineCap = "butt";
}
function sparks(s: Stage) {
  for (let i = 0; i < 9; i++) {
    const x = [34, 86, 152, -50, -s.framing.wagon + 40][i % 5]! - 8;
    s.line([[x, -2], [x - 14 - s.random() * 30, -4 - s.random() * 17]], 2.2, i % 2 ? GOLD : LAMP_LIGHT);
  }
}
function speedLines(s: Stage, share: number) {
  s.g.globalAlpha = share * 0.5;
  for (let i = 0; i < 6; i++) {
    const y = -40 - i * 26;
    const x = -s.framing.wagon - 14 - ((s.at * 0.7 + i * 83) % 70);
    s.line([[x, y], [x - 40 - ((i * 29) % 50), y]], 1.2, SNOW);
  }
  s.g.globalAlpha = 1;
}

export function train(s: Stage, braking: boolean) {
  const { scale, wagon: length, anchor } = s.framing;
  const bob = jolt(s);
  const line = 1.4 / Math.sqrt(scale);
  s.within(() => {
    s.g.translate(anchor, s.y(RAIL));
    s.g.scale(scale, scale);
    s.fillRect(-length + 8, 1, length + 164, 9, faded(INK, 0.3));
    wagon(s, line, bob);
    s.within(() => {
      s.g.translate(0, bob * 0.7);
      boiler(s, line);
      cab(s, line);
    });
    for (const x of [34, 86]) {
      wheel(s, line, x, [23, GOLD, 6]);
    }
    for (const x of [126, 152]) {
      wheel(s, line, x, [14, STEEL, 5]);
    }
    rods(s);
    if (braking) {
      sparks(s);
    }
    const fast = clamp((s.speed - 260) / 500, 0, 1);
    if (fast > 0) {
      speedLines(s, fast);
    }
  });
}
