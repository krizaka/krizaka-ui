import type { MarkGeometry } from "./drawing";

/**
 * The Krizaka mark (the company): a quill whose tip is a pen nib, with a red ink dot — `krizaka-a-nb2-1`, drawn thinner
 * (founder, 2026-12-20). The feather in two blues (`deep`, `ink`), the nib's hole in white, the dot in red. Small: the
 * feather and the nib as one solid shape each, the dot larger.
 * Its chosen SVGs: `official/krizaka-{light,dark}.svg` and `official/krizaka-small-{light,dark}.svg` (krizaka-internal#3845).
 */
export const KRIZAKA = {
  full: {
    viewBox: "0 0 64 64",
    layers: [
      {
        transform: "rotate(20 32 32) matrix(1.16 0 0 1.16 -5.1 -6.5)",
        shapes: [
          { d: "M32.9 38.6V14.6C33.1 10.6 34.6 8.3 36.4 8.3C38.6 8.4 39.4 11.6 38.9 16.2L38.2 19.6L35.6 21.8L38.3 21.2L37.3 28.4L34.7 30.6L36.9 30.8C36.2 34.6 34.8 37.4 32.9 38.6Z", fill: "deep", stroke: "deep", width: 0.8, join: "round" },
          { d: "M31.3 38.4V16.8C30.2 17.7 29.4 19.5 28.6 22.4L29.7 25.8L27.6 24.2C27 26.4 26.6 28.9 26.7 31.4L29.2 34.2L27.1 33.2C27.8 35.6 29.3 37.6 31.3 38.4Z", fill: "ink", stroke: "ink", width: 0.8, join: "round" },
          { d: "M29.4 41.2H34.6", stroke: "deep", width: 1.7, cap: "round" },
          { d: "M29.6 43.3H32V53.6Q30.6 49.6 27.8 47.4Z", fill: "ink", stroke: "ink", width: 0.8, join: "round" },
          { d: "M32 43.3H34.4L36.2 47.4Q33.4 49.6 32 53.6Z", fill: "deep", stroke: "deep", width: 0.8, join: "round" },
          { cx: 32, cy: 56.4, r: 1.3, fill: "dot" },
          { cx: 32, cy: 47.4, r: 1.15, fill: "hole" },
        ],
      },
    ],
  },
  small: {
    viewBox: "0 0 64 64",
    layers: [
      {
        transform: "rotate(20 32 32) matrix(1.18 0 0 1.18 -5.8 -6.6)",
        shapes: [
          { d: "M33.4 38.2V14C33.6 10.2 35.2 7.8 37 7.8C41.6 8.2 41.4 17 39.4 25.4C38 31.4 36 36.6 33.4 38.2Z", fill: "deep" },
          { d: "M30.8 38.2V15.6C27.4 18.4 24.4 26 24.8 31C25.2 35 28 37.6 30.8 38.2Z", fill: "ink" },
          { d: "M28.6 41.6H35.4L37.4 47Q34 49.8 32 54.6Q30 49.8 26.6 47Z", fill: "ink", stroke: "ink", width: 1.2, join: "round" },
          { cx: 32, cy: 58, r: 2.3, fill: "dot" },
        ],
      },
    ],
  },
  palette: {
    light: { deep: "#192649", ink: "#1e3e64", dot: "#b7343a", hole: "#ffffff" },
    dark: { deep: "#5679b4", ink: "#7fa6d8", dot: "#e3605f", hole: "#ffffff" },
  },
} as const satisfies MarkGeometry<"deep" | "ink" | "dot" | "hole">;
