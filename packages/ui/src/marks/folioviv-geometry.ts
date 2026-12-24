import type { MarkGeometry } from "./drawing";

/**
 * The Folioviv mark: the F with a hummingbird, its beak pointing left from the top bar — `folioviv-nb2-1` (founder,
 * 2026-12-20). Forest green, the wing in the shade. Small: the middle bar a stroke, no wing.
 * Its chosen SVGs: `official/folioviv-{light,dark}.svg` and `official/folioviv-small-{light,dark}.svg` (krizaka-internal#3845).
 */
export const FOLIOVIV = {
  full: {
    viewBox: "0 0 64 64",
    layers: [
      {
        transform: "matrix(1.26 0 0 1.26 -8.3 -8.2)",
        shapes: [
          { d: "M30.15 47V22M31 16.9H47.4", stroke: "green", width: 6.6, cap: "round" },
          { cx: 29.3, cy: 17.2, r: 3.9, fill: "green" },
          { d: "M25.6 16.2L13.5 17.6L13.5 18.1L25.6 19Z", fill: "green", stroke: "green", width: 0.7, join: "round" },
          { d: "M32.4 14.9Q35.3 16.6 35.9 20.3H33.5Q33.6 17 32.4 14.9Z", fill: "shade" },
          { d: "M33 28.6H47.6Q47 31.4 44.2 31.8H37L42.6 33.1Q41.8 35.3 39.8 35.3H33Z", fill: "green", stroke: "green", width: 0.6, join: "round" },
          { cx: 28.4, cy: 16.9, r: 1.15, fill: "eye" },
        ],
      },
    ],
  },
  small: {
    viewBox: "0 0 64 64",
    layers: [
      {
        transform: "matrix(1.26 0 0 1.26 -8.3 -8.2)",
        shapes: [
          { d: "M30.15 47V22M31 16.9H47.4M33 31.6H45", stroke: "green", width: 6.6, cap: "round" },
          { cx: 29.3, cy: 17.2, r: 4, fill: "green" },
          { d: "M25.6 15.4L13.6 16.9L13.6 18.7L25.6 19.8Z", fill: "green", stroke: "green", width: 1.6, join: "round" },
          { cx: 28.4, cy: 16.9, r: 1.5, fill: "eye" },
        ],
      },
    ],
  },
  palette: {
    light: { green: "#397849", shade: "#25582f", eye: "#ffffff" },
    dark: { green: "#5fae72", shade: "#3d8a50", eye: "#ffffff" },
  },
} as const satisfies MarkGeometry<"green" | "shade" | "eye">;
