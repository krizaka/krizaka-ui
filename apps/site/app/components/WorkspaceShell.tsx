import type { ReactNode } from "react";

import type { Locale } from "@/lib/i18n";
import { siteBarProps } from "@/lib/site-bar";

import { FieldsShortcut } from "./builder/FieldsShortcut";
import { RoutePageTransition } from "./RoutePageTransition";
import { SiteBar } from "./SiteBar";
import { SiteFooterView } from "./SiteFooterView";

/* The layout of a workspace page (the route group `(workspace)` of each language — the builder demo): the site's bar and footer, no
   docs menu, no table of contents — the whole width belongs to the tool. The first tab stop is the shortcut to its first field. The
   docs pages have DocsShell. */
export function WorkspaceShell({ locale, children }: Readonly<{ locale: Locale; children: ReactNode }>) {
  return (
    <>
      <FieldsShortcut />
      <SiteBar {...siteBarProps(locale)} wide />
      <RoutePageTransition>{children}</RoutePageTransition>
      <SiteFooterView locale={locale} wide />
    </>
  );
}
