import type { Metadata } from "next";

import { getDictionary, type Locale } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd, buildTechArticleJsonLd } from "@/lib/structured-data";
import { absoluteUrl } from "@/lib/urls";

import { JsonLd } from "../JsonLd";
import { Home } from "./Home";

/* The home, on its own route (the group `(home)` of each language): a route ships the client code of everything its pages may render,
   so the home imports its own examples only — not the component pages, the catalogue or the docs. */

export function homeMetadata(locale: Locale): Metadata {
  const { site, home } = getDictionary(locale);
  // The home names the site itself (no « · Krizaka UI » template).
  return { ...localizedMetadata(locale, { path: "/", title: site.meta.title, description: home.hero.lead }), title: { absolute: site.meta.title } };
}

export function HomePageView({ locale }: Readonly<{ locale: Locale }>) {
  const { docs, site, home } = getDictionary(locale);
  const url = absoluteUrl(locale, "/");
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: docs.sections.ui.title, url }])} />
      <JsonLd data={buildTechArticleJsonLd({ locale, title: site.meta.title, description: home.hero.lead, url })} />
      <Home locale={locale} />
    </>
  );
}
