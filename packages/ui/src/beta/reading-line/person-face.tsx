// A person beside the birds of the story: the one who decides is not a bird. A drawing, server-safe.
const LINE = { stroke: "#26304a", strokeWidth: 1.4, strokeLinejoin: "round" } as const;

/** A person, drawn with the same line as the mascots. Decoration. */
export function PersonFace({ size = 96 }: Readonly<{
  /** Its side, in px. */
  size?: number;
}>) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true" focusable="false">
      <ellipse cx="60" cy="110" rx="34" ry="3.5" fill="#000" opacity=".14" />
      <path d="M22 108C22 78 38 68 60 68s38 10 38 40z" fill="#2a5e8d" {...LINE} />
      <path d="M48 68l12 14 12-14" fill="#fff" {...LINE} />
      <path d="M52 56h16v12l-8 9-8-9z" fill="#f3c9a5" {...LINE} />
      <circle cx="60" cy="42" r="21" fill="#f7d5b5" {...LINE} />
      <path d="M38 42c-3-20 10-28 23-28s24 8 21 27c-5-3-7-9-8-13-9 5-25 5-32 3-1 4-2 8-4 11z" fill="#26304a" />
      <circle cx="52" cy="43" r="2.2" fill="#26304a" />
      <circle cx="68" cy="43" r="2.2" fill="#26304a" />
      <path d="M53 52q7 5 14 0" stroke="#26304a" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
