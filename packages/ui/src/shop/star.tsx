// Server-safe, internal. The star of a score, filled in the current colour; decorative: the words beside it say the figure.
export const StarGlyph = ({ className }: Readonly<{ className?: string }>) => (
  <svg aria-hidden viewBox="0 0 16 16" className={className}>
    <path fill="currentColor" d="M8 1.6l1.9 4.1 4.5.5-3.3 3 .9 4.4L8 11.4 4 13.6l.9-4.4-3.3-3 4.5-.5Z" />
  </svg>
);
