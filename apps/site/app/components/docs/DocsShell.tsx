import { KrizakaLogo } from "@krizaka/ui";
import { SkipLink } from "@krizaka/ui/skip-link";
import type { ReactNode } from "react";

import { getPageTree } from "@/lib/docs-source";
import { getDictionary, type Locale } from "@/lib/i18n";
import { siteBarProps } from "@/lib/site-bar";
import { localePath } from "@/lib/urls";

import { RoutePageTransition } from "../RoutePageTransition";
import { SiteBar } from "../SiteBar";
import { SiteFooterView } from "../SiteFooterView";
import { DocsChrome } from "./DocsChrome";
import { DocsSubnav } from "./DocsSubnav";
import { DocsLayout } from "./fumadocs/server";

/* The layout of the documentation pages (the route group `(docs)` of each language): the site's frame, and in it Fumadocs' docs
   layout, the sidebar of lib/docs-source.ts and the table of contents, until krizaka-internal#8114. The workspace pages (the
   `(workspace)` group: the builder demo) are outside it — the whole width and height are theirs. */
export function DocsShell({ locale, children }: Readonly<{ locale: Locale; children: ReactNode }>) {
  const t = getDictionary(locale);
  return (
    <DocsChrome>
      {/* The id Fumadocs gives the article of a page; a page that has none gives it to its own content. */}
      <SkipLink href="#nd-page">{t.site.bar.skip}</SkipLink>
      <SiteBar {...siteBarProps(locale)} wide />
      <DocsLayout
        tree={getPageTree(locale)}
        nav={{ title: <><KrizakaLogo size={18} animated={false} /> {t.docs.sections.ui.title}</>, url: localePath(locale, "/") }}
        themeSwitch={{ enabled: false }}
        searchToggle={{ enabled: false }}
        slots={{ header: DocsSubnav }}
        containerProps={{ className: "kz-docs" }}
      >
        <RoutePageTransition>{children}</RoutePageTransition>
      </DocsLayout>
      <SiteFooterView locale={locale} wide />
    </DocsChrome>
  );
}
