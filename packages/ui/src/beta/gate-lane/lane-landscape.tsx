// A daylight landscape for the backdrop of a lane: a sun like a record, ridges, a row of pines. A drawing, server-safe.
const RIDGES = [[60, 70], [230, 52], [400, 76], [540, 62], [700, 80]] as const;
const TINTS = ["#4ba3a6", "#8b7ccf", "#4ba3a6", "#2f9c95", "#8b7ccf"] as const;
const BASE = 140;
const HALF = 115;
/** The heights of the pines, a hand's draw that repeats. */
const TIPS = [119, 106, 113, 106, 111, 116, 108] as const;
const PINES = Array.from({ length: 20 }, (_, i) => ({ x: 80 + i * 33, top: TIPS[i % TIPS.length]!, tint: TINTS[i % TINTS.length]! }));

/** Ridges, pines and a low sun, in fine lines and flat colours. */
export function LaneLandscape() {
  return (
    <svg viewBox="0 0 720 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <g stroke="#26304a" strokeWidth="1.1">
        <circle cx="596" cy="104" r="58" fill="#ffc45a" />
        {[50, 43, 36, 29].map((r) => (
          <circle key={r} cx="596" cy="104" r={r} fill="none" stroke="#be601e" strokeOpacity=".4" />
        ))}
        <circle cx="596" cy="104" r="20" fill="#ef5d8f" />
      </g>
      {RIDGES.map(([x, y]) => (
        <g key={x}>
          <path d={`M${x - HALF} ${BASE}L${x} ${y}L${x + HALF} ${BASE}z`} fill="#dcd9f4" stroke="#6a679f" />
          <path d={`M${x} ${y}L${x + HALF} ${BASE}H${x + 12}z`} fill="#c0bbe8" />
          <path d={`M${x} ${y}l33 20l-18 -4l-13 7l-13 -7l-22 4z`} fill="#fff" />
        </g>
      ))}
      <rect y="138" width="720" height="40" fill="#f3f7fa" />
      {PINES.map(({ x, top, tint }) => {
        const half = (143 - top) * 0.37;
        return (
          <g key={x}>
            <path d={`M${x} ${top}L${x + half} 143H${x - half}z`} fill={tint} stroke="#26304a" strokeWidth=".9" strokeLinejoin="round" />
            <path d={`M${x} ${top}l${half * 0.36} 13l-4 -3l-3 3.5l-3 -.5z`} fill="#fff" />
          </g>
        );
      })}
    </svg>
  );
}
