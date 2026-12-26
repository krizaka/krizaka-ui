"use client";

import { PageTransition } from "@krizaka/ui/motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** The page change of the site (@krizaka/ui PageTransition), keyed by the address: only a change of page fades, never a section of the
    same page. Its opacity-only form is in globals.css; the other language is another document, which the browser fades. */
export function RoutePageTransition({ children }: Readonly<{ children: ReactNode }>) {
  return <PageTransition routeKey={usePathname()}>{children}</PageTransition>;
}
