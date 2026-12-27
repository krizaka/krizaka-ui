"use client";

import { ProductLogo } from "@krizaka/ui";
import { languageNames } from "@krizaka/ui/language-switch";
import { NavBar } from "@krizaka/ui/nav-bar";
import { Page } from "@krizaka/ui/page";
import { ThemeToggle } from "@krizaka/ui/theme";
import Link from "next/link";
import { usePathname } from "next/navigation";

import type { TranslationDictionary } from "@/lib/i18n";
import { type Locale, LOCALES } from "@/lib/locales";
import type { ProposalGroup } from "@/lib/search-results";
import { KRIZAKA_UI_REPO_URL } from "@/lib/site";
import { barePath, localePath } from "@/lib/urls";

import { SiteSearch } from "./SiteSearch";

/** Where the bar's four links go: this site's own sections, and the addresses under each. */
const LINKS = [
  { id: "start", path: "/installation", match: ["/installation", "/theming"] },
  { id: "foundations", path: "/foundations/tokens", match: ["/foundations"] },
  { id: "components", path: "/components", match: ["/components"] },
  { id: "tooling", path: "/packages/tailwind", match: ["/packages"] },
] as const;

export type SiteBarProps = Readonly<{
  locale: Locale;
  words: TranslationDictionary["site"]["bar"];
  /** What the search proposes before a word is typed (lib/search-proposals.ts). */
  proposals: readonly ProposalGroup[];
  /** On the documentation's width. */
  wide?: boolean;
  /** The page of an unknown address: the other language has no such page either, so the switch leads to its home. */
  lost?: boolean;
}>;

/** The floating bar of the boards: the Krizaka mark and the site's name, the four links to this site's own sections, then the search,
    the source of the library, the theme and the language; on a phone, the search and one menu. */
export function SiteBar({ locale, words, proposals, wide = false, lost = false }: Readonly<SiteBarProps>) {
  const pathname = barePath(usePathname() ?? "/");
  const page = lost ? "/" : pathname;
  const links = LINKS.map(({ id, path, match }) => ({ id, href: localePath(locale, path), label: words[id], active: match.some((start) => page.startsWith(start)) }));
  // The same page in each language, each named in its own, French first, as on the boards.
  const languages = LOCALES.toReversed().map((code) => ({ code, name: languageNames[code] ?? code, href: localePath(code, page) }));
  const theme = <ThemeToggle variant="ghost" label={words.theme} className="size-11" />;
  const language = <NavBar.Language label={words.language} current={locale} languages={languages} />;
  return (
    <Page size={wide ? "wide" : undefined} className="kz-site-bar-wrap sticky top-3 z-40 pt-3 [view-transition-name:site-bar]">
      <NavBar.Root label={words.label} compactAfter={false} className="kz-site-bar max-w-none md:max-lg:gap-1">
        <NavBar.Brand asChild>
          <Link href={localePath(locale, "/")} aria-label={words.home}>
            <ProductLogo id="krizaka" size={24} animated={false} />
            Krizaka UI
          </Link>
        </NavBar.Brand>
        <NavBar.Items>
          {links.map((link) => (
            <NavBar.Link key={link.id} asChild active={link.active} className="h-11 whitespace-nowrap max-lg:px-1.5">
              <Link href={link.href}>{link.label}</Link>
            </NavBar.Link>
          ))}
        </NavBar.Items>
        {/* On a phone, the room of the search and the menu from the first paint: the page may arrive between the two. */}
        <NavBar.Actions className="max-md:min-w-24">
          <SiteSearch locale={locale} words={words} proposals={proposals} />
          <span className="hidden items-center gap-1 md:inline-flex">
            <NavBar.Repo href={KRIZAKA_UI_REPO_URL} label={words.repo} className="size-11" />
            {theme}
            {language}
          </span>
          <NavBar.Mobile openLabel={words.open} closeLabel={words.close} className="max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain">
            {links.map((link) => (
              <NavBar.MobileLink key={link.id} asChild active={link.active}>
                <Link href={link.href}>{link.label}</Link>
              </NavBar.MobileLink>
            ))}
            <NavBar.MobileLink href={KRIZAKA_UI_REPO_URL}>{words.repo}</NavBar.MobileLink>
            <NavBar.MobilePreferences label={words.preferences}>
              {theme}
              {language}
            </NavBar.MobilePreferences>
          </NavBar.Mobile>
        </NavBar.Actions>
      </NavBar.Root>
    </Page>
  );
}
