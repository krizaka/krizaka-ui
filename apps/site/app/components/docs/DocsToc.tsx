"use client";

import type { ComponentProps } from "react";

import { useI18n } from "../I18nProvider";
import { TableOfContents, TOCPopover } from "./fumadocs/client";

/* The contents of a page, beside it or above it on a phone: a named navigation each time. Fumadocs draws the first in a plain `<div>` and
   the second in a second `<header>` of the document (axe: region, landmark-no-duplicate-banner). Until krizaka-internal#8114. */
export function DocsToc(props: Readonly<ComponentProps<typeof TableOfContents>>) {
  const { t } = useI18n();
  return <TableOfContents {...props} container={{ role: "navigation", "aria-label": t.docs.chrome.onThisPage }} />;
}

export function DocsTocPopover(props: Readonly<ComponentProps<typeof TOCPopover>>) {
  const { t } = useI18n();
  return (
    <nav aria-label={t.docs.chrome.onThisPage} className="contents xl:hidden">
      <TOCPopover {...props} />
    </nav>
  );
}
