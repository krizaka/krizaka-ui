// The canvas and its camera: a road seen in perspective (`z` is the distance: 1 at the track, more behind it), and the few
// strokes everything is drawn with — a flat colour and a fine line.
import { clamp } from "../../../media";
import { INK, seeded } from "./palette";

export type Point = readonly [number, number];
/** A flat colour, its outline's width (0: none) and its outline's colour. */
type Paint = readonly [fill: string, line?: number, ink?: string];

/** How a scene is framed: where the load stands, the horizon, the track, the scale. */
export interface Framing {
  scale: number;
  horizon: number;
  track: number;
  /** Where the engine's back stands on the picture, in pixels. */
  anchor: number;
  /** The length of the wagon. */
  wagon: number;
  /** Narrow: a phone. */
  small: boolean;
}

export class Stage {
  readonly g: CanvasRenderingContext2D;
  /** For what changes at each picture: the sparks, the smoke, the paper. */
  readonly random = seeded(1789);
  width = 1;
  height = 1;
  density = 1;
  framing: Framing = { scale: 1, horizon: 0, track: 0, anchor: 0, wagon: 0, small: false };
  /** How far the train has gone, its speed, and the seconds drawn so far. */
  at = 0;
  speed = 0;
  time = 0;
  readonly #canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D) {
    this.#canvas = canvas;
    this.g = context;
  }

  fit(frame: (width: number, height: number) => Framing) {
    this.width = this.#canvas.clientWidth || 1;
    this.height = this.#canvas.clientHeight || 1;
    this.density = clamp(globalThis.devicePixelRatio || 1, 1, 2);
    this.#canvas.width = Math.round(this.width * this.density);
    this.#canvas.height = Math.round(this.height * this.density);
    this.framing = frame(this.width, this.height);
  }

  begin() {
    this.g.setTransform(this.density, 0, 0, this.density, 0, 0);
    this.g.lineJoin = "round";
  }

  x(place: number, z: number) {
    return this.framing.anchor + ((place - this.at) * this.framing.scale) / z;
  }
  y(z: number) {
    return this.framing.horizon + (this.framing.track - this.framing.horizon) / z;
  }
  size(z: number) {
    return this.framing.scale / z;
  }
  /** Whether a thing at `x` (`before` and `after`: how far it reaches) may be on the picture. */
  sees(x: number, before: number, after: number) {
    return x > -before && x < this.width + after;
  }

  paint([fill, line = 1.3, ink = INK]: Paint) {
    this.g.fillStyle = fill;
    this.g.fill();
    if (line > 0) {
      this.g.strokeStyle = ink;
      this.g.lineWidth = line;
      this.g.stroke();
    }
  }
  shape(points: readonly Point[], ...paint: Paint) {
    this.g.beginPath();
    for (const [x, y] of points) {
      this.g.lineTo(x, y);
    }
    this.g.closePath();
    this.paint(paint);
  }
  box([x, y, width, height]: readonly [number, number, number, number], paint: Paint, radius: number | number[] = 0) {
    this.g.beginPath();
    this.g.roundRect(x, y, width, height, radius);
    this.paint(paint);
  }
  dot(x: number, y: number, radius: number, ...paint: Paint) {
    this.g.beginPath();
    this.g.arc(x, y, radius, 0, 7);
    this.paint(paint);
  }
  /** An open line through `points`, in the current stroke or the one given. */
  line(points: readonly Point[], width?: number, ink?: string) {
    this.g.beginPath();
    for (const [i, [x, y]] of points.entries()) {
      if (i === 0) {
        this.g.moveTo(x, y);
      } else {
        this.g.lineTo(x, y);
      }
    }
    this.g.lineWidth = width ?? this.g.lineWidth;
    this.g.strokeStyle = ink ?? this.g.strokeStyle;
    this.g.stroke();
  }
  fillRect(x: number, y: number, width: number, height: number, fill: string) {
    this.g.fillStyle = fill;
    this.g.fillRect(x, y, width, height);
  }
  /** The signature of the picture: a line that goes up and down `count` times. */
  zigzag([x, y, width, height]: readonly [number, number, number, number], count: number, ink: string, line: number) {
    this.g.lineJoin = "miter";
    this.line(
      Array.from({ length: count + 1 }, (_, i) => [x + (width * i) / count, y + (i % 2 ? 0 : height)] as const),
      line,
      ink,
    );
    this.g.lineJoin = "round";
  }
  shadow(x: number, y: number, rx: number, ry: number, fill: string) {
    this.g.fillStyle = fill;
    this.g.beginPath();
    this.g.ellipse(x, y, rx, ry, 0, 0, 7);
    this.g.fill();
  }
  /** Draws inside its own transform; the canvas is given back as it was. */
  within(draw: () => void) {
    this.g.save();
    draw();
    this.g.restore();
  }
  clipped(x: number, y: number, width: number, height: number, draw: () => void) {
    this.within(() => {
      this.g.beginPath();
      this.g.rect(x, y, width, height);
      this.g.clip();
      draw();
    });
  }
}

/** A small picture drawn once and stamped many times. */
export function sprite(width: number, height: number, draw: (g: CanvasRenderingContext2D) => void): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const g = canvas.getContext("2d");
  if (g) {
    draw(g);
  }
  return canvas;
}
