// The track and the train: a wagon that carries the change, and its engine.
import { clamp } from "../../../media";
import { AMBER, BLUE, GREEN, INK, LAMP_LIGHT, PINK, RED, TEAL, WHITE } from "./palette";
import type { Stage } from "./stage";

/** The small jolt of the rails, as the train rolls. */
export const jolt = (s: Stage) => (s.speed > 30 ? Math.sin(s.at / 34) * 0.9 : 0);
/** Where the wheels touch the rail. */
// @fixed: a depth of the drawing itself, not a setting
export const RAIL = 0.955;

export function track(s: Stage) {
  const top = s.y(1.16);
  const bottom = s.y(0.86) + 8;
  s.fillRect(0, top, s.width, bottom - top, "#dcdfec");
  s.fillRect(0, top, s.width, 1, "rgba(38,48,74,.35)");
  s.fillRect(0, bottom, s.width, 1, "rgba(38,48,74,.35)");
  const GAP = 40;
  for (let place = Math.floor((s.at - 1400) / GAP) * GAP; place < s.at + 1400; place += GAP) {
    const far = s.x(place, 1.11);
    if (s.sees(far, 80, 60)) {
      s.shape([[far, s.y(1.11)], [s.x(place + 15, 1.11), s.y(1.11)], [s.x(place + 15, 0.9), s.y(0.9)], [s.x(place, 0.9), s.y(0.9)]], "#d2a27e", 0.9);
    }
  }
  for (const z of [1.06, 0.95]) {
    s.box([-4, s.y(z) - 2, s.width + 8, 4.5 * s.framing.scale], [WHITE, 1.1]);
  }
}

function wheel(s: Stage, line: number, x: number, [radius, color, spokes]: readonly [number, string, number]) {
  s.dot(x, -radius, radius, WHITE, line * 1.3);
  s.dot(x, -radius, radius - 4, color, line * 0.8);
  s.within(() => {
    s.g.translate(x, -radius);
    s.g.rotate(s.at / radius);
    for (let i = 0; i < spokes; i++) {
      s.g.rotate((Math.PI * 2) / spokes);
      s.line([[0, 0], [0, radius - 5]], 1.8, WHITE);
    }
  });
  s.dot(x, -radius, radius * 0.2, WHITE, line * 0.8);
}

function wagon(s: Stage, line: number, bob: number) {
  const length = s.framing.wagon;
  s.box([-16, -38, 26, 6], [INK, 0]);
  for (const x of [-length + 40, -length + 78, -88, -50]) {
    wheel(s, line, x, [15, TEAL, 5]);
  }
  s.box([-length, -54 + bob, length - 6, 20], [WHITE, line], 2);
  s.clipped(-length + 1, -53 + bob, length - 8, 18, () => {
    s.zigzag([-length - 4, -50 + bob, length + 4, 11], 30, PINK, 3.2);
    s.zigzag([-length + 2, -46 + bob, length + 4, 11], 30, TEAL, 1.8);
  });
}

function boiler(s: Stage, line: number) {
  s.box([0, -46, 164, 14], [INK, 0], 2);
  s.box([162, -47, 8, 24], [RED, line], 1);
  s.box([170, -41, 8, 5], [WHITE, line], 1);
  s.shape([[142, -30], [172, -8], [142, -8]], AMBER, line);
  s.box([72, -116, 74, 70], [BLUE, line], 4);
  s.box([142, -119, 24, 73], [INK, line], [3, 8, 8, 3]);
  s.clipped(73, -115, 68, 68, () => {
    s.zigzag([66, -92, 90, 22], 5, PINK, 7);
    s.zigzag([70, -78, 90, 22], 5, AMBER, 4);
    s.zigzag([66, -101, 90, 22], 5, "#7fd3e0", 2.4);
  });
  s.fillRect(77, -112, 60, 2, "rgba(255,255,255,.55)");
  s.box([90, -134, 22, 18], [AMBER, line], [10, 10, 0, 0]);
  s.shape([[145, -118], [141, -158], [163, -158], [159, -118]], BLUE, line);
  s.box([138, -167, 28, 9], [AMBER, line], 2);
}
function cab(s: Stage, line: number) {
  s.box([4, -166, 70, 120], [BLUE, line], 3);
  s.box([11, -156, 56, 62], ["#fff0c4", line], 4);
  s.box([12, -84, 54, 30], ["#356f9f", line], 2);
  s.clipped(13, -83, 52, 28, () => s.zigzag([6, -76, 70, 13], 5, AMBER, 3));
  s.box([-6, -178, 90, 12], [RED, line], 5);
  s.box([-3, -184, 84, 7], [WHITE, line], 4);
  s.dot(168, -98, 7, LAMP_LIGHT, line);
  s.shape([[175, -101], [268, -132], [268, -58], [175, -95]], "rgba(255,226,130,.38)", 0);
}
function rods(s: Stage) {
  const angle = s.at / 23 + 1.57;
  const x = Math.cos(angle) * 12;
  const y = Math.sin(angle) * 12;
  s.g.lineCap = "round";
  for (const [ink, width] of [[INK, 6.4], [WHITE, 3.6]] as const) {
    s.line([[34 + x, -23 + y], [86 + x, -23 + y], [138, -30]], width, ink);
  }
  s.g.lineCap = "butt";
}
function sparks(s: Stage) {
  for (let i = 0; i < 9; i++) {
    const x = [34, 86, 152, -50, -s.framing.wagon + 40][i % 5]! - 8;
    s.line([[x, -2], [x - 14 - s.random() * 30, -4 - s.random() * 17]], 2.2, i % 2 ? AMBER : PINK);
  }
}
function speedLines(s: Stage, share: number) {
  s.g.globalAlpha = share * 0.55;
  for (let i = 0; i < 6; i++) {
    const y = -40 - i * 26;
    const x = -s.framing.wagon - 14 - ((s.at * 0.7 + i * 83) % 70);
    s.line([[x, y], [x - 40 - ((i * 29) % 50), y]], 1.2, INK);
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
    s.fillRect(-length + 8, 1, length + 164, 9, "rgba(62,58,130,.22)");
    wagon(s, line, bob);
    s.within(() => {
      s.g.translate(0, bob * 0.7);
      boiler(s, line);
      cab(s, line);
    });
    for (const x of [34, 86]) {
      wheel(s, line, x, [23, RED, 6]);
    }
    for (const x of [126, 152]) {
      wheel(s, line, x, [14, AMBER, 5]);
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

/** What the drawn load says of itself: on its way, refused, accepted. */
export type LoadMark = "moving" | "refused" | "accepted";
const MARK_COLORS: Record<LoadMark, string> = { moving: "#b9b1ea", refused: RED, accepted: GREEN };

/** The change as a drawn page on the wagon, where the page has no room for a real card. */
export function drawnLoad(s: Stage, mark: LoadMark, lean: number) {
  const { scale, anchor } = s.framing;
  const line = 1.4 / Math.sqrt(scale);
  s.within(() => {
    s.g.translate(anchor - 100 * scale, s.y(RAIL) - (54 - jolt(s)) * scale);
    s.g.scale(scale, scale);
    s.g.rotate(lean);
    s.box([-66, -100, 138, 100], [MARK_COLORS[mark], 0], 6);
    s.box([-72, -106, 138, 100], [WHITE, line], 6);
    s.g.lineCap = "round";
    for (const [y, width, ink] of [[-84, 78, INK], [-62, 100, "#c9cede"], [-42, 60, "#c9cede"]] as const) {
      s.line([[-54, y], [-54 + width, y]], 7, ink);
    }
    if (mark === "accepted") {
      s.dot(42, -34, 15, GREEN, line);
      s.line([[35, -34], [40, -28], [50, -40]], 4.5, WHITE);
    }
    s.g.lineCap = "butt";
  });
}
