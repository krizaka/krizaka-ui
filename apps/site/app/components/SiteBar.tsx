"use client";

/* The bar of ui.krizaka.com, on @krizaka/ui's NavBar, in the three zones every Krizaka site shares (NAV-SYS):
   left, who this is — the Krizaka UI mark, (no family switcher: krizaka.com is the only way back, through the footer);
   centre, this site — Get started ·
   Foundations · Components · Templates and the version it documents; right, the tools — search (Fumadocs' dialog, ⌘K),
   the repository, the theme, the language (NavBar.Language: the family's one switch). */

import { MoonIcon, SearchIcon, SunIcon } from "@krizaka/icons";
import { KrizakaLogo } from "@krizaka/ui";
import { Button } from "@krizaka/ui/button";
import { Kbd } from "@krizaka/ui/kbd";
import { languageNames } from "@krizaka/ui/language-switch";
import { NavBar } from "@krizaka/ui/nav-bar";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { LOCALES } from "@/lib/locales";
import { KRIZAKA_UI_REPO_URL } from "@/lib/site";
import { BUILDER_PATH, localePath } from "@/lib/urls";

import { useSearchContext } from "./docs/fumadocs/client";
import { useI18n } from "./I18nProvider";
import { useSiteTheme } from "./SiteTheme";

const LINKS = [
  { id: "getStarted", path: "/installation", match: ["/installation", "/theming", "/packages", "/mobile"] },
  { id: "foundations", path: "/foundations/tokens", match: ["/foundations"] },
  { id: "components", path: "/components", match: ["/components"] },
  { id: "templates", path: "/templates", match: ["/templates"] },
  { id: "builder", path: BUILDER_PATH, match: [BUILDER_PATH] },
] as const;

export function SiteBar({ version }: Readonly<{ version: string }>) {
  const { t, locale } = useI18n();
  const b = t.site.bar;
  const { theme, toggleTheme } = useSiteTheme();
  const { setOpenSearch } = useSearchContext();
  const path = (usePathname() ?? "/").replace(/^\/fr(?=\/|$)/, "") || "/";
  // The same page in each language (English at the root, French under /fr), each named in its own language.
  const language = { label: b.language, current: locale, languages: LOCALES.map((code) => ({ code, name: languageNames[code] ?? code, href: localePath(code, path) })) };

  return (
    <div className="kz-site-bar-wrap pointer-events-none fixed inset-x-0 top-3 z-50 [view-transition-name:site-bar]">
      <NavBar.Root label={b.mainAria} className="kz-site-bar pointer-events-auto" data-frame="docs">
        <NavBar.Brand asChild>
          <Link href={localePath(locale, "/")}>
            <KrizakaLogo size={26} animated={false} />
            {b.label}
          </Link>
        </NavBar.Brand>

        <NavBar.Items>
          {LINKS.map((l) => (
            <NavBar.Link key={l.id} asChild active={l.match.some((m) => path.startsWith(m))}>
              <Link href={localePath(locale, l.path)}>{b[l.id]}</Link>
            </NavBar.Link>
          ))}
        </NavBar.Items>
        <NavBar.Badge version={version} title={b.versionTitle} className="hidden lg:inline-flex" />

        <NavBar.Actions className="gap-1">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            shape="pill"
            onClick={() => setOpenSearch(true)}
            aria-label={b.searchAria}
            aria-keyshortcuts="Meta+K Control+K"
            className="w-9 px-0 font-normal text-fg-secondary lg:w-auto lg:pl-3 lg:pr-1.5"
          >
            <SearchIcon size={14} />
            <span className="hidden lg:inline">{b.search}</span>
            {/* The shortcut is drawn by CSS: the visible text of the button stays « Search », which its name contains (WCAG 2.5.3). */}
            <Kbd aria-hidden data-key="⌘K" className="hidden before:content-[attr(data-key)] lg:inline-flex" />
          </Button>

          <span aria-hidden className="mx-1 hidden h-4 w-px bg-border-subtle lg:block" />

          <NavBar.Repo href={KRIZAKA_UI_REPO_URL} label={b.githubAria} />

          <Button type="button" variant="ghost" size="icon" shape="pill" onClick={toggleTheme} aria-label={theme === "dark" ? b.lightMode : b.darkMode} className="h-9 w-9">
            {theme === "dark" ? <SunIcon size={16} /> : <MoonIcon size={16} />}
          </Button>

<NavBar.Language {...language} className="hidden sm:inline-flex" />

          <NavBar.Mobile openLabel={b.openMenu} closeLabel={b.closeMenu}>
            {LINKS.map((l) => (
              <NavBar.MobileLink key={l.id} href={localePath(locale, l.path)}>
                {b[l.id]}
              </NavBar.MobileLink>
            ))}
            <NavBar.Language {...language} />
          </NavBar.Mobile>
        </NavBar.Actions>
      </NavBar.Root>
    </div>
  );
}
