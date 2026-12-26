import type { MarkGeometry } from "./drawing";

/**
 * The Kridoc mark (the managed storage): the crane K, lightly refined (founder, 2026-12-20) — the neck curving to the
 * head, the beak open to the left, the two wings of the K, the lower one in the shade; the same colours in both themes.
 * Small: heavier strokes, no eye.
 * Its chosen SVGs: `official/kridoc-{light,dark}.svg` and `official/kridoc-small-{light,dark}.svg` (krizaka-internal#3845).
 */
export const KRIDOC = {
  full: {
    viewBox: "80 80 240 240",
    layers: [
      {
        shapes: [
          { d: "M178 298 V155 A28 28 0 0 0 150 127", stroke: "blue", width: 22, cap: "round", join: "round" },
          { cx: 150, cy: 129, r: 13, fill: "blue" },
          { d: "M148 119 L151 139.2 L89 158 Z", fill: "blue", stroke: "blue", width: 5.7, join: "round" },
          { d: "M186 194 V238 L294 104 Z", fill: "blue", stroke: "blue", width: 5.7, join: "round" },
          { d: "M186 212 V252 L296 298 Z", fill: "shade", stroke: "shade", width: 5.7, join: "round" },
          { cx: 152, cy: 128, r: 4.8, fill: "eye" },
        ],
      },
    ],
  },
  small: {
    viewBox: "80 80 240 240",
    layers: [
      {
        shapes: [
          { d: "M176 296 V162 A30 30 0 0 0 146 132", stroke: "blue", width: 30, cap: "round", join: "round" },
          { d: "M140 122 L146 142 L88 160 Z", fill: "blue", stroke: "blue", width: 8, join: "round" },
          { d: "M188 186 V244 L296 108 Z", fill: "blue", stroke: "blue", width: 8, join: "round" },
          { d: "M188 206 V258 L298 296 Z", fill: "shade", stroke: "shade", width: 8, join: "round" },
        ],
      },
    ],
  },
  palette: {
    light: { blue: "#2c6ae8", shade: "#2355ba", eye: "#eef4ff" },
    dark: { blue: "#2c6ae8", shade: "#2355ba", eye: "#eef4ff" },
  },
} as const satisfies MarkGeometry<"blue" | "shade" | "eye">;
