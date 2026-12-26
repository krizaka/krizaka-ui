// Client (it watches its list on the page). A list or a table whose rows arrive, leave or change place without a jump.
import * as React from "react";

import { arriveMark } from "../../arrive-mark";
import { cn } from "../../cn";
import { watchRows } from "./shift-rows";

export type ListShiftProps = React.ComponentProps<"div"> & {
  /** A CSS selector of the element whose children are the rows. Default: the first `tbody`, or else the first `ul` or `ol`. */
  list?: string;
};

/**
 * Wrap a list or a table once: when its rows change, a new one fades in, one that left fades out, the others slide to their
 * place. It watches the page, so a sort inside `DataTable` is seen. The change is instant under reduced motion, above 100
 * rows, for a virtualized table, and when no row is common to before and after. The list may scroll by itself; this element
 * may not (no `overflow` on it): the image of a row that left is placed in it.
 */
export function ListShift({ list, className, children, ref, ...props }: Readonly<ListShiftProps>) {
  const root = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => root.current!, []);
  React.useLayoutEffect(() => watchRows(root.current!, list), [list]);
  return (
    <div {...props} ref={root} className={cn("relative", className)}>
      {children}
    </div>
  );
}

/** The attribute that washes a row once per change: spread it on an element inside the row, or on the row. */
export const changedMark = (changes: number | undefined): { "data-kz-arrive"?: "" | "again" } => arriveMark(changes);
