import { neutral } from "./shared";
import type { WU_SAMA } from "./wu-sama-geometry";

/** The gradients an ink mark (the Wu-sama byline mark) reads: its ink, its blue and its halo. */
type InkGradients = Pick<typeof WU_SAMA, "ink" | "blue" | "glow">;

/** The ink, blue and glow gradients of an ink mark in Krizaka's colours, under the instance's own ids. */
export function InkDefs({ ids: id, geometry: G }: Readonly<{ ids: Record<"ink" | "blue" | "glow", string>; geometry: InkGradients }>) {
  return (
    <defs>
      <linearGradient id={id.ink} gradientUnits="userSpaceOnUse" x1={G.ink.x1} y1={G.ink.y1} x2={G.ink.x2} y2={G.ink.y2}>
        <stop offset="0%" stopColor={neutral("--kz-text-secondary", 60)} />
        <stop offset="100%" stopColor={neutral("--kz-text-primary", 92)} />
      </linearGradient>
      <linearGradient id={id.blue} gradientUnits="userSpaceOnUse" x1={G.blue.x1} y1={G.blue.y1} x2={G.blue.x2} y2={G.blue.y2}>
        {G.blue.stops.map(([offset, color]) => (
          <stop key={offset} offset={offset} stopColor={color} />
        ))}
      </linearGradient>
      <radialGradient id={id.glow} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={G.glow.color} stopOpacity={G.glow.opacity} />
        <stop offset="100%" stopColor={G.glow.color} stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}
