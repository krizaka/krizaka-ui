import * as React from "react";

export interface MarkedTextProps {
  /** The whole text. */
  children: string;
  /** The passages to mark, word for word. One that is not in the text marks nothing. */
  quotes: readonly string[];
}

interface Passage {
  readonly start: number;
  readonly end: number;
}
/** Where the quotes are, in the order of the text; one that overlaps an earlier one is left out. */
function passagesOf(text: string, quotes: readonly string[]): Passage[] {
  const found = quotes
    .filter(Boolean)
    .map((quote) => ({ start: text.indexOf(quote), end: text.indexOf(quote) + quote.length }))
    .filter(({ start }) => start >= 0)
    .sort((a, b) => a.start - b.start);
  const kept: Passage[] = [];
  for (const passage of found) {
    if (passage.start >= (kept.at(-1)?.end ?? 0)) {
      kept.push(passage);
    }
  }
  return kept;
}

/** A text whose quoted passages are marked, as a pen would. */
export function MarkedText({ children, quotes }: Readonly<MarkedTextProps>) {
  const passages = passagesOf(children, quotes);
  return (
    <>
      {passages.map(({ start, end }, i) => (
        <React.Fragment key={start}>
          {children.slice(passages[i - 1]?.end ?? 0, start)}
          <mark>{children.slice(start, end)}</mark>
        </React.Fragment>
      ))}
      {children.slice(passages.at(-1)?.end ?? 0)}
    </>
  );
}
