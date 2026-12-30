"use client";

/* The home's search: one wide field that opens the bar's search. */

import { SearchIcon } from "@krizaka/icons";
import { Kbd } from "@krizaka/ui/kbd";

const openSearch = () => document.querySelector<HTMLElement>(".kz-site-bar [aria-keyshortcuts]")?.click();

/* No aria-label: the accessible name is the visible text (WCAG 2.5.3, Label in Name), the placeholder and the shortcut. */
export function HomeSearch({ placeholder }: Readonly<{ placeholder: string }>) {
  return (
    <button type="button" className="kz-home-search" onClick={openSearch} aria-keyshortcuts="Meta+K Control+K">
      <SearchIcon size={16} aria-hidden />
      <span>{placeholder}</span>
      <Kbd>⌘K</Kbd>
    </button>
  );
}
