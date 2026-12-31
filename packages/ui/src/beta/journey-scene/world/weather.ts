// What floats: the smoke of the engine, the snow, the paper of the arrival.
import { clamp } from "../../../media";
import { AMBER, BLUE, PINK, TEAL, VIOLET, WHITE } from "./palette";
import type { Stage } from "./stage";

export function smoke(s: Stage) {
  let puffs: { at: number; height: number; age: number; radius: number; drift: number; rise: number }[] = [];
  let due = 0;
  return {
    clear: () => {
      puffs = [];
    },
    draw: (dt: number) => {
      const { scale, track } = s.framing;
      due += dt * (2.4 + Math.min(6, Math.abs(s.speed) / 110));
      while (due > 1) {
        due--;
        puffs.push({ at: s.at + 148, height: 178, age: 1, radius: 6 + s.random() * 3, drift: 26 + s.random() * 20, rise: 18 + s.random() * 14 });
      }
      for (const puff of puffs) {
        puff.age -= dt * 0.48;
        puff.height += puff.rise * dt * 2.1;
        puff.at += puff.drift * dt * (s.speed > 60 ? -0.4 : -0.7);
        puff.radius += dt * 11;
      }
      puffs = puffs.filter((puff) => puff.age > 0);
      for (const puff of puffs) {
        s.g.globalAlpha = clamp(puff.age * 1.6, 0, 1);
        s.dot(s.x(puff.at, 1), track - puff.height * scale, puff.radius * scale * 1.2, WHITE, 1.1);
      }
      s.g.globalAlpha = 1;
    },
  };
}

export function snow(s: Stage, random: () => number) {
  const flakes = Array.from({ length: 40 }, () => ({ x: random(), y: random(), z: 0.6 + random() * 1.5 }));
  return (dt: number) => {
    for (const flake of flakes) {
      flake.y += (dt * 0.08) / flake.z;
      flake.x -= (dt * (s.speed * 0.9 + 14)) / flake.z / s.width;
      flake.x -= Math.floor(flake.x);
      flake.y -= Math.floor(flake.y);
      s.dot(flake.x * s.width, flake.y * s.height, 2.4 / flake.z, WHITE, 0.7, "rgba(84,112,150,.5)");
    }
  };
}

const PAPERS = [PINK, TEAL, AMBER, VIOLET, BLUE];
const SHAPES: readonly ((s: Stage, color: string) => void)[] = [
  (s, color) => s.zigzag([-12, -3, 24, 7], 5, color, 2.4),
  (s, color) => s.shape([[-6, 5], [0, -6], [6, 5]], color, 1),
  (s, color) => s.dot(0, 0, 4.5, WHITE, 2.2, color),
  (s, color) => {
    s.fillRect(-6, -1.3, 12, 2.6, color);
    s.fillRect(-1.3, -6, 2.6, 12, color);
  },
];
export function confetti(s: Stage) {
  let papers: { x: number; y: number; fall: number; angle: number; turn: number; index: number }[] = [];
  return (dt: number, falling: boolean) => {
    if (!falling) {
      papers = [];
      return;
    }
    if (dt > 0 && papers.length < 46 && s.random() < 0.5) {
      papers.push({ x: s.random() * s.width, y: -12, fall: 60 + s.random() * 70, angle: s.random() * 6, turn: s.random() * 4 - 2, index: papers.length });
    }
    for (const paper of papers) {
      paper.y = paper.y > s.height ? -12 : paper.y + paper.fall * dt;
      paper.angle += paper.turn * dt;
      s.within(() => {
        s.g.translate(paper.x + Math.sin(paper.angle) * 14, paper.y);
        s.g.rotate(paper.angle);
        SHAPES[paper.index % SHAPES.length]!(s, PAPERS[paper.index % PAPERS.length]!);
      });
    }
  };
}
