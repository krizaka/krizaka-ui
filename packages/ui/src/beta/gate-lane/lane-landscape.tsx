// A night landscape for the backdrop of a lane: stars, a moon like a record, the hill and its cross, a row of pines
// under the snow. A drawing, server-safe, the same in both themes.
const BASE = 140;
/** The heights of the pines, a hand's draw that repeats. */
const TIPS = [119, 106, 113, 106, 111, 116, 108] as const;
const PINES = Array.from({ length: 20 }, (_, i) => ({ x: 80 + i * 33, top: TIPS[i % TIPS.length]! }));
const STARS = Array.from({ length: 34 }, (_, i) => ({ x: (i * 137) % 720, y: (i * 53) % 96, r: 0.6 + (i % 3) * 0.3, o: 0.2 + (i % 4) * 0.12 }));

/** The hill, its lit cross, the moon and the pines, in flat night colours. */
export function LaneLandscape() {
  return (
    <svg viewBox="0 0 720 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      {STARS.map(({ x, y, r, o }) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#fff" opacity={o} />
      ))}
      <circle cx="478" cy="46" r="26" fill="#f1c766" />
      {[21, 16, 11].map((r) => (
        <circle key={r} cx="478" cy="46" r={r} fill="none" stroke="#8c6e21" strokeOpacity=".45" />
      ))}
      <circle cx="478" cy="46" r="7" fill="#1d3654" />
      <path d={`M-20,${BASE}C120,${BASE - 18} 170,64 262,58C340,54 390,96 470,104C560,114 640,124 740,${BASE}z`} fill="#223d72" />
      <path d="M262 58v-15M256 48h12" stroke="#ffe9b0" strokeWidth="1.8" strokeLinecap="round" />
      <rect y="138" width="720" height="40" fill="#a9bfde" />
      {PINES.map(({ x, top }) => {
        const half = (143 - top) * 0.37;
        return (
          <g key={x}>
            <path d={`M${x} ${top}L${x + half} 143H${x - half}z`} fill="#1c3a63" />
            <path d={`M${x} ${top}l${half * 0.36} 13l-4 -3l-3 3.5l-3 -.5z`} fill="#c9d8ee" />
          </g>
        );
      })}
    </svg>
  );
}
