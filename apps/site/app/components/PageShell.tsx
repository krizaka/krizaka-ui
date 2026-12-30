import { SkipLink } from "@krizaka/ui/skip-link";
import type { ReactNode } from "react";

import { getDictionary, type Locale } from "@/lib/i18n";
import { siteBarProps } from "@/lib/site-bar";

import { RoutePageTransition } from "./RoutePageTransition";
import { SiteBar } from "./SiteBar";
import { SiteFooterView } from "./SiteFooterView";

/* The layout of a page that is neither documentation nor a workspace (the route group `(home)` of each language): the site's frame
   at the page's own width, no sidebar. */
export function PageShell({ locale, children }: Readonly<{ locale: Locale; children: ReactNode }>) {
  return (
    <>
      <SkipLink href="#content">{getDictionary(locale).site.bar.skip}</SkipLink>
      <SiteBar {...siteBarProps(locale)} />
      <RoutePageTransition>{children}</RoutePageTransition>
      <SiteFooterView locale={locale} />
    </>
  );
}
