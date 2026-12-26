// The mark of a row that changed (motion.css, « arrival »): one wash per change. The same attribute kept from one change to
// the next would not play again, so the mark alternates between two values, each with its own (identical) keyframes.

/** The attribute that washes a row once, for its nth change; nothing for a row that never changed. */
export function arriveMark(changes: boolean | number | undefined): { "data-kz-arrive"?: "" | "again" } {
  const count = Number(changes ?? 0);
  if (count === 0) {
    return {};
  }
  return { "data-kz-arrive": count % 2 === 0 ? "again" : "" };
}
