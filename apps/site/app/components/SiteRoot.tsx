import { MotionObserver } from "@krizaka/ui/motion";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { getDictionary, type Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { buildSiteGraph } from "@/lib/structured-data";

import { I18nProvider } from "./I18nProvider";
import { JsonLd } from "./JsonLd";
import { SiteDocument } from "./SiteDocument";

/** What every page of a language shares: the title template, the description, the Open Graph card, the icon. */
export function siteMetadata(locale: Locale): Metadata {
  const m = getDictionary(locale).site.meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: m.title, template: m.titleTemplate },
    description: m.description,
    applicationName: "Krizaka UI",
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/icon.png", sizes: "32x32", type: "image/png" },
      ],
      apple: { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    },
    openGraph: {
      siteName: "Krizaka UI",
      type: "website",
      locale: locale === "en" ? "en_US" : "fr_CA",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: m.ogAlt }],
    },
    twitter: { card: "summary_large_image", images: ["/og.png"] },
    robots: { index: true, follow: true },
  };
}

/** The page surface of the product register (`--kz-surface-0`) in each theme, for the browser's own bar: a meta cannot read a token.
    ThemeSync puts the theme shown in both once the page runs. */
const GROUNDS = [
  { media: "(prefers-color-scheme: light)", color: "#fbfbfa" },
  { media: "(prefers-color-scheme: dark)", color: "#111318" },
];

export const siteViewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: GROUNDS };

/* The root of every page, in one language (each language has its own root layout, for <html lang>): the document, the words, the page.
   The bar and the footer belong to the group layouts: the docs pages sit in Fumadocs' docs layout (docs/DocsShell.tsx), the builder
   demo in the workspace (WorkspaceShell.tsx, its shortcut comes before the bar). */
export function SiteRoot({ locale, children }: Readonly<{ locale: Locale; children: ReactNode }>) {
  return (
    <SiteDocument
      locale={locale}
      head={
        <>
          <link rel="preconnect" href="https://krizaka-assets.b-cdn.net" />
          <JsonLd data={buildSiteGraph(locale)} />
          <noscript>
            <style>{"[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}"}</style>
          </noscript>
        </>
      }
    >
      <I18nProvider locale={locale} messages={getDictionary(locale)}>
        {children}
      </I18nProvider>
      <MotionObserver />
    </SiteDocument>
  );
}
