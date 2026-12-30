import type { SiteBarProps } from "@/app/components/SiteBar";

import { getDictionary, type Locale } from "./i18n";
import { searchProposals } from "./search-proposals";

/** What the bar is given on every page of a language: its words and what its search proposes. */
export function siteBarProps(locale: Locale): Pick<SiteBarProps, "locale" | "words" | "proposals"> {
  return { locale, words: getDictionary(locale).site.bar, proposals: searchProposals(locale) };
}
