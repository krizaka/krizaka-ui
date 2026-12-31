// Client (follows the reading). Rows on a line that fills as they are read: who does what, with a small page that goes
// down with the reader, or links with their dates. The words never move; without the script the line is only a line.
import * as React from "react";

import { cn } from "../../cn";
import { useReading } from "../reading";

/** Writes the depth on the block at each frame, and gives the row reached. */
function useLine(share: number) {
  const box = React.useRef<HTMLOListElement>(null);
  const [row, setRow] = React.useState(0);
  useReading(box, ":scope > li", () => share, (reading) => {
    box.current!.style.setProperty("--kz-read", `${Math.round(reading.depth)}px`);
    setRow(reading.row);
  });
  return { box, row };
}

export interface LineRole {
  /** A stable key. */
  id: string;
  /** What they do, one verb (“Writes.”), large. */
  verb: string;
  /** Who, in a few words. */
  who: string;
  /** What it means. */
  text: string;
  /** Their pictures: mascots, a drawing. */
  faces?: React.ReactNode;
  /** The one who says no: the page stops there, in red. */
  refuses?: boolean;
}
export interface RoleLineProps extends Omit<React.ComponentProps<"ol">, "children"> {
  /** Who does what, in the order the work meets them. */
  roles: readonly LineRole[];
}
/** Who does what, in order: a page goes down the line with the reading, from one to the next. */
export function RoleLine({ roles, className, ...props }: Readonly<RoleLineProps>) {
  const { box, row } = useLine(0.55);
  return (
    <ol ref={box} className={cn("kz-trail", className)} data-kind="roles" data-refused={roles[row]?.refuses ? "" : undefined} {...props}>
      {roles.map((role, i) => (
        <li key={role.id} data-read={i === row ? "now" : undefined}>
          <h3>{role.verb}</h3>
          <div className="kz-trail-faces" aria-hidden="true">
            {role.faces}
          </div>
          <p>
            <strong>{role.who}</strong> {role.text}
          </p>
        </li>
      ))}
    </ol>
  );
}

export interface LineEntry {
  /** Where it leads. */
  href: string;
  /** The date as it is read. */
  date: string;
  /** The date for machines (`2026-12-29`). */
  dateTime: string;
  title: string;
  /** What is in it, in a sentence. */
  text: string;
}
export interface DatedLineProps extends Omit<React.ComponentProps<"ol">, "children"> {
  /** The dated links, in the order they are read. */
  entries: readonly LineEntry[];
}
/** Links with their dates, on a line that fills to the one being read. */
export function DatedLine({ entries, className, ...props }: Readonly<DatedLineProps>) {
  const { box, row } = useLine(0.6);
  return (
    <ol ref={box} className={cn("kz-trail", className)} data-kind="dates" {...props}>
      {entries.map((entry, i) => (
        <li key={entry.href} data-read={i <= row ? "now" : undefined}>
          <time dateTime={entry.dateTime}>{entry.date}</time>
          <a href={entry.href}>{entry.title}</a>
          <p>{entry.text}</p>
        </li>
      ))}
    </ol>
  );
}
