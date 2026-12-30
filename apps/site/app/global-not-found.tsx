import { Button } from "@krizaka/ui/button";
import { ErrorPage } from "@krizaka/ui/error-page";
import { SkipLink } from "@krizaka/ui/skip-link";
import type { Metadata } from "next";

import { getDictionary, type Locale } from "@/lib/i18n";
import { LOCALES } from "@/lib/locales";
import { siteBarProps } from "@/lib/site-bar";
import { servedPath } from "@/lib/urls";

import { SiteBar } from "./components/SiteBar";
import { SiteDocument } from "./components/SiteDocument";
import { SiteFooterView } from "./components/SiteFooterView";

/* The page of an unknown address. The host serves one 404.html for the site, so it holds both languages: the address says which one is
   shown, before the first paint (`data-address`, globals.css). Without JavaScript, English. */
export const metadata: Metadata = { title: "404 · Krizaka UI", robots: { index: false } };

export { siteViewport as viewport } from "./components/SiteRoot";

/** The address's prefix picks the language, as `barePath` reads it (lib/urls.ts). */
const PICK_LANGUAGE = String.raw`(function(d){d.lang=/^\/fr(\/|$)/.test(location.pathname)?"fr":"en";d.dataset.address=d.lang})(document.documentElement)`;

/** The message: a small « 404 » in ink above the title, no bird, on the frame's left edge (globals.css, until krizaka-internal#8094). */
function Missing({ locale }: Readonly<{ locale: Locale }>) {
  const t = getDictionary(locale).site.notFound;
  return (
    <ErrorPage
      className="justify-items-start! text-left!"
      code="404"
      title={t.title}
      text={t.lead}
      actions={
        <Button asChild variant="primary" size="lg">
          <a href={servedPath(locale, "/components")}>{t.components}</a>
        </Button>
      }
    />
  );
}

export default function GlobalNotFound() {
  return (
    <SiteDocument locale="en" head={<script dangerouslySetInnerHTML={{ __html: PICK_LANGUAGE }} />}>
      {/* Both skip links come before both frames: a link after another page's links is no skip link, the hidden frame's included. */}
      {LOCALES.map((locale) => (
        <div key={locale} lang={locale} data-frame={locale} className="contents">
          <SkipLink href={`#content-${locale}`}>{getDictionary(locale).site.bar.skip}</SkipLink>
        </div>
      ))}
      {LOCALES.map((locale) => (
        <div key={locale} lang={locale} data-frame={locale} className="contents">
          <SiteBar {...siteBarProps(locale)} lost />
          <main id={`content-${locale}`}>
            <Missing locale={locale} />
          </main>
          <SiteFooterView locale={locale} />
        </div>
      ))}
    </SiteDocument>
  );
}
