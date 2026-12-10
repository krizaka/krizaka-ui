/**
 * `SessionBoundary` — one account's cache never shows to the next. Render it inside the query provider with the id of
 * the signed-in account (`null` when signed out): when the id changes, requests in flight are cancelled and the cache
 * is emptied before the children render again, and the children remount so no component keeps the old account's state.
 */
import { useQueryClient } from "@tanstack/react-query";
import { Fragment, type ReactNode, useState } from "react";

import { clearSession } from "./core.js";

export interface SessionBoundaryProps {
  /** The signed-in account (or session) id; `null` or `undefined` when nobody is signed in. */
  sessionId: string | null | undefined;
  children?: ReactNode;
}

export function SessionBoundary({ sessionId, children }: Readonly<SessionBoundaryProps>) {
  const client = useQueryClient();
  const [current, setCurrent] = useState(sessionId);
  if (current !== sessionId) {
    // adjusting state during render: the children below render once, already against an empty cache
    setCurrent(sessionId);
    clearSession(client);
  }
  return <Fragment key={sessionId ?? ""}>{children}</Fragment>;
}
