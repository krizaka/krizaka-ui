// The lit lantern of the night scene, as a drawing: the light of the one who decides, without a face.
/** A lit lantern on its bracket. Decoration: hide it from assistive technology where it stands. */
export function Lantern({ size = 96 }: Readonly<{
  /** Its side, in px. */
  size?: number;
}>) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="kz-lantern-glow">
          <stop offset="0" stopColor="#ffd98a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="62" r="58" fill="url(#kz-lantern-glow)" />
      <path d="M60 8v12M44 20h32" stroke="#b4c3d9" strokeWidth="4" strokeLinecap="round" />
      <path d="M46 34l14-12 14 12z" fill="#1d3654" stroke="#b4c3d9" strokeWidth="3" strokeLinejoin="round" />
      <rect x="44" y="36" width="32" height="50" rx="5" fill="#f3ead3" stroke="#b4c3d9" strokeWidth="3" />
      <path d="M60 52c7 8 9 13 9 18a9 9 0 0 1-18 0c0-5 2-10 9-18z" fill="#e9b44c" />
      <path d="M60 62c3 4 4 6 4 9a4 4 0 0 1-8 0c0-3 1-5 4-9z" fill="#fff6dc" />
      <path d="M40 88h40v6a4 4 0 0 1-4 4H44a4 4 0 0 1-4-4z" fill="#1d3654" stroke="#b4c3d9" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}
