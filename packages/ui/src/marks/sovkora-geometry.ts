import type { MarkGeometry } from "./drawing";

/**
 * The Sovkora mark: a long-beaked bird whose body closes into the O of sOvkora — `sovkora-b-nb2-1` (founder,
 * 2026-12-20; the trademark risk accepted on 2026-12-22, « A : les 6 maintenant »). The ring in orange, the shoulder in
 * the deep orange. Small: the ring and the head alone.
 * Its chosen SVGs: `official/sovkora-{light,dark}.svg` and `official/sovkora-small-{light,dark}.svg` (krizaka-internal#3845).
 */
export const SOVKORA = {
  full: {
    viewBox: "0 0 64 64",
    layers: [
      {
        transform: "matrix(1.22 0 0 1.22 -7.2 -7)",
        shapes: [
          { d: "M17.9 19.1H24.1L25 20.6A13.55 13.55 0 0 0 18.66 29.65L13.04 28.66A19.25 19.25 0 0 1 17.9 19.1Z", fill: "deep" },
          { d: "M15.85 29.15A16.4 16.4 0 1 0 29.72 15.76", stroke: "orange", width: 5.7, cap: "round" },
          { d: "M24.6 15.1C25.6 13.5 27.4 12.8 30 12.8L30.6 18.7C28.6 18.9 27.4 19.3 26.4 19.7C25.5 19.4 25 18.9 24.4 18.5ZM24.8 15.2L13.5 16.6L13.5 17L24.4 18.3Z", fill: "orange", stroke: "orange", width: 0.7, join: "round" },
          { cx: 28.3, cy: 15.4, r: 1.1, fill: "eye" },
        ],
      },
    ],
  },
  small: {
    viewBox: "0 0 64 64",
    layers: [
      {
        transform: "matrix(1.22 0 0 1.22 -7.2 -7)",
        shapes: [
          { d: "M15.85 29.15A16.4 16.4 0 1 0 29.72 15.76", stroke: "orange", width: 6.4, cap: "round" },
          { d: "M24 14.2C25.4 12.6 27.6 11.8 30.4 11.8L30.8 19.4C28.6 19.6 27 20 26 20.6L13.4 18L13.4 16Z", fill: "orange", stroke: "orange", width: 1.6, join: "round" },
          { cx: 28.3, cy: 15.5, r: 1.5, fill: "eye" },
        ],
      },
    ],
  },
  palette: {
    light: { deep: "#a8480c", orange: "#d56615", eye: "#ffffff" },
    dark: { deep: "#c65f14", orange: "#ee7f2c", eye: "#ffffff" },
  },
} as const satisfies MarkGeometry<"deep" | "orange" | "eye">;
