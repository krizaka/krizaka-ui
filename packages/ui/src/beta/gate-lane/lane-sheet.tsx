// Server-safe. A sheet of paper with a folded corner: what goes in, and what the card carries along its checks.

export interface LaneSheetProps {
  /** Width in pixels; the height follows. Default 30. */
  size?: number;
}

/** A sheet, drawn with the text's colour. Decoration: the name beside it says what it is. */
export function LaneSheet({ size = 30 }: Readonly<LaneSheetProps>) {
  return (
    <svg width={size} height={(size * 38) / 30} viewBox="0 0 30 38" fill="var(--kz-surface-1)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M2 2h17l9 9v25H2z" />
      <path d="M19 2v9h9M8 19h14M8 25h14M8 31h8" />
    </svg>
  );
}
