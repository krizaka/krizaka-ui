// Client (it listens). What each check looks at, a column for each check, in order. When the page's `GateLane` shows a
// case, the line that stops it lights up here; nothing else moves.
import * as React from "react";

import { cn } from "../../cn";
import { LANE_CASE_EVENT, shownLaneCase } from "../gate-lane/lane-event";

export interface CheckColumn {
  /** A stable key. */
  id: string;
  /** The check's name (“The hand-in”). */
  title: string;
  /** When it runs, in a few words. */
  when: string;
  /** What it looks at, a line each. */
  lines: readonly string[];
  /** Beside the name: a mascot, a mark. Decoration. */
  media?: React.ReactNode;
  /** The column of a person, not of a check: it stands apart, in the night's colours. */
  person?: boolean;
}
export interface CheckTableProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** The table's accessible name (“What each check looks at”). */
  label: string;
  /** A column for each check, in the order a change meets them. */
  columns: readonly CheckColumn[];
  /** For each case of the page's `GateLane`, by its `id`: the column and the line that stop it. */
  hits?: Readonly<Record<string, { column: string; line: number }>>;
  /** The case whose line is lit, when the page says it itself. Default: the one the lane shows. */
  hit?: string;
}

/** The case the page's lane shows, once it has shown one. */
function useLaneCase(): string | undefined {
  return React.useSyncExternalStore(hearLaneCase, shownLaneCase, () => undefined);
}

/** Calls back each time the page's lane shows another case. */
function hearLaneCase(changed: () => void): () => void {
  document.addEventListener(LANE_CASE_EVENT, changed);
  return () => document.removeEventListener(LANE_CASE_EVENT, changed);
}

/** A column for each check and the lines it reads; the line that stops the case shown is lit. */
export function CheckTable({ label, columns, hits = {}, hit, className, ...props }: Readonly<CheckTableProps>) {
  const shown = useLaneCase();
  const lit = hits[hit ?? shown ?? ""];
  const column = columns.find((one) => one.id === lit?.column);
  return (
    <div role="group" aria-label={label} className={cn("kz-checks", className)} style={{ "--count": columns.length } as React.CSSProperties} {...props}>
      {columns.map((one) => (
        <section key={one.id} data-person={one.person ? "" : undefined} data-hit={one === column ? "" : undefined}>
          <header>
            {one.media && <span aria-hidden="true">{one.media}</span>}
            <h3>
              {one.title}
              <small>{one.when}</small>
            </h3>
          </header>
          <ul>
            {one.lines.map((line, i) => (
              <li key={line} aria-current={one === column && i === lit?.line ? "true" : undefined}>
                {line}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <output className="sr-only">{column ? `${column.title} : ${column.lines[lit!.line] ?? ""}` : ""}</output>
    </div>
  );
}
