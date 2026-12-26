"use client";

import { SidebarIcon } from "lucide-react";

import { useI18n } from "../I18nProvider";
import { useDocsLayout } from "./fumadocs/client";

/* The row under the site's bar on a phone: where the reader is, and the button of the sidebar. Fumadocs draws it as a second
   `<header>` of the page; the page has one banner, the site's bar (axe: landmark-no-duplicate-banner). Until krizaka-internal#8114. */
export function DocsSubnav() {
  const { t } = useI18n();
  const { navTitle: Title, sidebar } = useDocsLayout().slots;
  return (
    <nav id="nd-subnav" aria-label={t.docs.chrome.nav} className="sticky top-(--fd-docs-row-1) z-30 flex h-(--fd-header-height) items-center border-b bg-fd-background ps-4 pe-2.5 [grid-area:header] max-md:layout:[--fd-header-height:--spacing(14)] md:hidden">
      {Title && <Title className="inline-flex grow items-center gap-2.5 font-semibold" />}
      <sidebar.trigger className="grid size-11 place-items-center rounded-md text-fg-secondary hover:text-fg focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
        <SidebarIcon size={18} aria-hidden />
      </sidebar.trigger>
    </nav>
  );
}
