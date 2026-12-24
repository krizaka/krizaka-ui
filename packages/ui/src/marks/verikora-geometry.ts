import type { MarkGeometry } from "./drawing";

/**
 * The Verikora mark: the V with a long-beaked bird — `verikora-pro-1` (founder, 2026-12-20). The wing and the tail in
 * ink, the body and the beak in indigo, the wing cut where it meets the tail. Small: wing and tail as one shape.
 * Its chosen SVGs: `official/verikora-{light,dark}.svg` and `official/verikora-small-{light,dark}.svg` (krizaka-internal#3845).
 */
export const VERIKORA = {
  full: {
    viewBox: "0 0 64 64",
    layers: [
      {
        transform: "matrix(1.22 0 0 1.22 -10.6 -7.3)",
        cut: { d: "M20.4 34.7A4.6 4.6 0 0 1 28.4 33.5", width: 0.9, box: [-20, -20, 104, 104] },
        shapes: [
          { d: "M17.2 24.3H21.4Q23.6 24.3 24.6 26.4L29.6 37L24 39.6L16.6 25.6Q16.4 24.3 17.2 24.3Z", fill: "ink", stroke: "ink", width: 0.8, join: "round" },
          { d: "M29.4 43.7L39.4 22.2", stroke: "indigo", width: 6.9, cap: "round" },
          { d: "M42 19.8L55.2 16.5L55.4 17.1L42.6 23.8Z", fill: "indigo", stroke: "indigo", width: 0.8, join: "round" },
          { d: "M24.7 32.3A4 4 0 0 1 27.4 39.2L18.2 44.5Q15.6 45.6 14.2 45Q13.6 44.6 14 44L21.4 33.8Q22.8 32.3 24.7 32.3Z", fill: "ink", stroke: "ink", width: 0.8, join: "round" },
        ],
      },
      {
        transform: "matrix(1.22 0 0 1.22 -10.6 -7.3)",
        shapes: [
          { cx: 40.2, cy: 22.3, r: 1.15, fill: "eye" },
        ],
      },
    ],
  },
  small: {
    viewBox: "0 0 64 64",
    layers: [
      {
        transform: "matrix(1.22 0 0 1.22 -10.6 -7.3)",
        shapes: [
          { d: "M17.2 24.3H21.4Q23.6 24.3 24.6 26.4L28.6 35L27.4 39.2L18.2 44.5Q15.6 45.6 14 44.4L21 34.2L16.6 25.6Q16.4 24.3 17.2 24.3Z", fill: "ink", stroke: "ink", join: "round" },
          { d: "M29.4 43.7L39.4 22.2", stroke: "indigo", width: 7.4, cap: "round" },
          { d: "M42 19.4L55 16.4L55.4 17.4L42.6 24.2Z", fill: "indigo", stroke: "indigo", width: 1.4, join: "round" },
          { cx: 40.2, cy: 22.3, r: 1.5, fill: "eye" },
        ],
      },
    ],
  },
  palette: {
    light: { ink: "#2a2766", indigo: "#464eb9", eye: "#ffffff" },
    dark: { ink: "#5258c4", indigo: "#8189ee", eye: "#ffffff" },
  },
} as const satisfies MarkGeometry<"ink" | "indigo" | "eye">;
