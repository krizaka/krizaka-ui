// The sheet of one ticket: what it promises and where each part stands. Words only; the host says the state of each row.
import type * as React from "react";

import { cn } from "../../cn";

/** Where a row stands: not started, being done, done, or refused. */
export type TicketRowState = "todo" | "now" | "done" | "refused";
export interface TicketRow {
  /** What the row is about (“The proof”). */
  label: string;
  /** Where it stands, in words: the state is never said by the mark alone. */
  value: string;
  state: TicketRowState;
}
export interface TicketSheetProps extends Omit<React.ComponentProps<"aside">, "children" | "title"> {
  /** The small line above the title (“The ticket”). */
  eyebrow: string;
  /** A short mark beside it (“example”). */
  tag?: string;
  /** The ticket's title. */
  title: string;
  /** What the ticket promises, a row for each part, with where it stands. */
  rows: readonly TicketRow[];
  /** One sentence under the rows. */
  note?: string;
  /** Whether a row that changes is read aloud. Off while the rows change by themselves. @default "polite" */
  live?: "polite" | "off";
}

const MARKS: Record<TicketRowState, React.ReactNode> = {
  todo: null,
  now: null,
  done: <path d="M3.4 8.4l3 3 6-6.6" />,
  refused: <path d="M4.4 4.4l7.2 7.2M11.6 4.4l-7.2 7.2" />,
};

/** The sheet of a ticket: its title, then a row for each part, each with its state in words. */
export function TicketSheet({ eyebrow, tag, title, rows, note, live = "polite", className, ...props }: Readonly<TicketSheetProps>) {
  return (
    <aside aria-label={eyebrow} className={cn("kz-ticket", className)} {...props}>
      <p className="kz-ticket-eyebrow">
        <span>{eyebrow}</span>
        {tag && <small>{tag}</small>}
      </p>
      <p className="kz-ticket-title">{title}</p>
      <dl aria-live={live}>
        {rows.map((row) => (
          <div key={row.label} data-state={row.state}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <circle cx="8" cy="8" r="6.8" />
              {MARKS[row.state]}
            </svg>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
      {note && <p className="kz-ticket-note">{note}</p>}
    </aside>
  );
}
