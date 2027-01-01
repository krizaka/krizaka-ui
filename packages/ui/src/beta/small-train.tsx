// The train of the journey, small: the marker of a route or of a lane. A drawing of the story, the same in both themes.
const RINGS = [[9, 40, 4], [38, 40, 4], [59, 38.6, 5.4], [73, 38.6, 5.4], [85, 40.4, 3.6]] as const;

/** The engine and its wagon with a page on it. Decoration. */
export function SmallTrain({ className }: Readonly<{
  /** Its size and its place. */
  className?: string;
}>) {
  return (
    <svg className={className} viewBox="0 0 92 46" aria-hidden="true" focusable="false">
      <g stroke="#0b1633" strokeWidth="1.1" strokeLinejoin="round">
        <rect x="1" y="5" width="44" height="22" rx="2.5" fill="#f3ead3" />
        <rect x="0.6" y="29" width="47" height="6" rx="1" fill="#fff" />
        <rect x="51" y="33" width="38" height="3" fill="#0b1633" />
        <rect x="68" y="17" width="16" height="16" rx="1.5" fill="#1f3f72" />
        <rect x="83" y="16" width="6" height="17" rx="2" fill="#0b1633" />
        <path d="M83 16l-1-9h7l-1 9z" fill="#1f3f72" />
        <rect x="52" y="9" width="17" height="24" rx="1.5" fill="#1f3f72" />
        <rect x="54.5" y="12" width="12" height="10" rx="1.5" fill="#f6c76b" />
        <rect x="50" y="6" width="21" height="3.6" rx="1.8" fill="#0b1633" />
      </g>
      <path d="M7 12h28M7 19h17" stroke="#1d3654" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M2 34l4-3.6 4 3.6 4-3.6 4 3.6 4-3.6 4 3.6 4-3.6 4 3.6 4-3.6 4 3.6 4-3.6M69 28l4-5 4 5 4-5" fill="none" stroke="#8c6e21" strokeWidth="1.5" />
      <circle cx="60.5" cy="17.5" r="3.4" fill="#e9b44c" />
      <g fill="#a9bddb" stroke="#0b1633" strokeWidth="1.3">
        {RINGS.map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} />
        ))}
      </g>
    </svg>
  );
}
