"use client";

import { SearchIcon } from "@krizaka/icons";
import { Button } from "@krizaka/ui/button";
import { Kbd } from "@krizaka/ui/kbd";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import type { TranslationDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locales";
import type { ProposalGroup } from "@/lib/search-results";

/* The palette and the search engine come when a reader first opens the search, and the index with them: a page that is only read
   downloads neither. */
const SiteSearchDialog = dynamic(() => import("./SiteSearchDialog"), { ssr: false });

type SiteSearchProps = Readonly<{ locale: Locale; words: TranslationDictionary["site"]["bar"]; proposals: readonly ProposalGroup[] }>;

/** The search of the documentation: the bar's button, ⌘K or Ctrl K. The 404 holds a bar per language (app/global-not-found.tsx): the
    one of the document's language answers the keys. */
export function SiteSearch({ locale, words, proposals }: Readonly<SiteSearchProps>) {
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState(false);
  const show = () => {
    setAsked(true);
    setOpen(true);
  };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k" || document.documentElement.lang !== locale) {return;}
      event.preventDefault();
      setAsked(true);
      setOpen((now) => !now);
    };
    globalThis.addEventListener("keydown", onKey);
    return () => globalThis.removeEventListener("keydown", onKey);
  }, [locale]);
  return (
    <>
      <Button type="button" variant="ghost" onClick={show} aria-label={words.searchLabel} aria-keyshortcuts="Meta+K Control+K" className="h-11 min-w-11 gap-2 px-3 font-normal text-fg-secondary">
        <SearchIcon size={18} aria-hidden />
        <span className="hidden xl:inline">{words.search}</span>
        {/* The shortcut is drawn by CSS: the visible text of the control stays « Rechercher », which its name contains (WCAG 2.5.3). */}
        <Kbd size="sm" aria-hidden data-key="⌘K" className="hidden before:content-[attr(data-key)] xl:inline-flex" />
      </Button>
      {asked && <SiteSearchDialog locale={locale} words={words} proposals={proposals} open={open} onOpenChange={setOpen} />}
    </>
  );
}
