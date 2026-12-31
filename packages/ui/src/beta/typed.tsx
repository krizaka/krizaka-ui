// What the betas share to write a line as a person types it. A drawing of the line, hidden from assistive technology: the
// block that types it also holds the whole line as text.
import * as React from "react";

/** The line, letter by letter, `every` milliseconds each, after `delay`. Give it a `key` for each new line. `still`: the whole line at once. */
export function Typed({ text, every, delay = 0, still }: Readonly<{ text: string; every: number; delay?: number; still: boolean }>) {
  const [shown, setShown] = React.useState(0);
  const done = still || shown >= text.length;
  React.useEffect(() => {
    if (done) {
      return;
    }
    const timer = setTimeout(() => setShown((n) => n + 1), shown === 0 ? delay + every : every);
    return () => clearTimeout(timer);
  }, [done, shown, delay, every]);
  return <span aria-hidden="true">{done ? text : text.slice(0, shown)}</span>;
}
