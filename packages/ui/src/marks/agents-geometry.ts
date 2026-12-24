import type { MarkGeometry } from "./drawing";

/**
 * The Krizaka Agents mark: the weaver is the A — its two legs, its head and beak at the apex, its strand the crossbar,
 * passing over the legs (the cut) (founder, 2026-12-20). Gold, the inside of the right leg in the shade; the eye is
 * white in light and the page's own dark in dark. Small: a straight strand, heavier legs.
 * Its chosen SVGs: `official/agents-{light,dark}.svg` and `official/agents-small-{light,dark}.svg` (krizaka-internal#3845).
 */
export const AGENTS = {
  full: {
    viewBox: "80 80 240 240",
    layers: [
      {
        cut: { d: "M204 241 C240 240 270 232 300 217", width: 26, box: [0, 0, 400, 400] },
        shapes: [
          { d: "M204 150 L268 282", stroke: "gold", width: 34, cap: "round", join: "round" },
          { d: "M194.9 170.1 L255.7 217.7 L283.3 274.6 A17 17 0 0 1 252.7 289.4 Z", fill: "shade" },
          { d: "M196 138 L132 282", stroke: "gold", width: 34, cap: "round", join: "round" },
          { cx: 200, cy: 134, r: 34, fill: "gold" },
          { d: "M176 113 L180 152 L128 142 Z", fill: "gold", stroke: "gold", width: 5.7, join: "round" },
        ],
      },
      {
        shapes: [
          { d: "M112 226 C160 246 240 246 298 218", stroke: "gold", width: 14, cap: "round", join: "round" },
          { cx: 190, cy: 127, r: 6.5, fill: "eye" },
        ],
      },
    ],
  },
  small: {
    viewBox: "80 80 240 240",
    layers: [
      {
        cut: { d: "M204 236 H310", width: 40, box: [0, 0, 400, 400] },
        shapes: [
          { d: "M206 150 L270 280", stroke: "shade", width: 40, cap: "round", join: "round" },
          { d: "M196 138 L130 280", stroke: "gold", width: 40, cap: "round", join: "round" },
          { cx: 202, cy: 130, r: 38, fill: "gold" },
          { d: "M176 102 L180 152 L116 140 Z", fill: "gold", stroke: "gold", width: 6, join: "round" },
        ],
      },
      {
        shapes: [
          { d: "M108 236 H302", stroke: "gold", width: 18, cap: "round", join: "round" },
          { cx: 194, cy: 124, r: 9.5, fill: "eye" },
        ],
      },
    ],
  },
  palette: {
    light: { gold: "#8c6e21", shade: "#64501a", eye: "#ffffff" },
    dark: { gold: "#c9a24a", shade: "#8c6e21", eye: "#151b18" },
  },
} as const satisfies MarkGeometry<"gold" | "shade" | "eye">;
