import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { type ComponentPageData, type DocsPage as Page, getSource, pageText } from "@/lib/docs-source";
import { getDictionary, type Locale } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd, buildTechArticleJsonLd } from "@/lib/structured-data";
import { ICONS_PAGE, purposeOf,TYPOGRAPHY_PAGE } from "@/lib/ui-foundations";
import { BRAND_PAGE, MOBILE_PAGE, PLATFORMS_PAGE, TEMPLATE_PAGE } from "@/lib/ui-ia";
import { getRegistryItem } from "@/lib/ui-registry";
import { absoluteUrl } from "@/lib/urls";

import { JsonLd } from "../JsonLd";
import { BrandMarksDoc } from "./BrandMarksDoc";
import { ComponentDoc, componentToc } from "./ComponentDoc";
import { DomainDoc } from "./DomainDoc";
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "./fumadocs/server";
import { IconsDoc, iconsToc } from "./IconsDoc";
import { InlineCode } from "./InlineCode";
import { getMdxComponents } from "./mdx";
import { MobileDoc } from "./MobileDoc";
import { PlatformsDoc } from "./PlatformsDoc";
import { TemplatesDoc, templatesToc } from "./TemplatesDoc";
import { TypographyDoc, typographyToc } from "./TypographyDoc";

/* Every page of ui.krizaka.com, in one language: the routes (app/(en)/en/(docs)/[...slug], app/(fr)/fr/(docs)/[...slug]) only say
   which language and which page. */

/** Every page's slugs but the home's, for generateStaticParams (the same pages in both languages). The home has its own
    route (app/(en)/en/(docs)/page.tsx, HomePageView): a route ships the client code of every component its pages may render, so the
    home no longer carries the component pages' and the docs' code, nor they the home's. */
export function docsStaticParams(locale: Locale) {
  return getSource(locale)
    .getPages()
    .filter((page) => page.slugs.length > 0)
    .map((page) => ({ slug: page.slugs }));
}

function resolve(locale: Locale, slug: string[] = []): Page {
  const page = getSource(locale).getPage(slug);
  if (!page) {notFound();}
  return page;
}

const pathOf = (slug: string[] = []) => (slug.length ? `/${slug.join("/")}` : "/");

export function docsMetadata(locale: Locale, slug: string[] = []): Metadata {
  const page = resolve(locale, slug);
  const t = getDictionary(locale);
  const text = pageText(page, t);
  // The home names the site itself; every other page is "<page> · Krizaka UI" (the layout's template).
  const title = slug.length ? text.title : { absolute: t.site.meta.title };
  return { ...localizedMetadata(locale, { path: pathOf(slug), title: slug.length ? text.title : t.site.meta.title, description: text.description }), title };
}

/* A page plus its JSON-LD — a BreadcrumbList (Krizaka UI › page) and a TechArticle. */
export function DocsPageView({ locale, slug = [] }: Readonly<{ locale: Locale; slug?: string[] }>) {
  const page = resolve(locale, slug);
  const t = getDictionary(locale);
  const own = pageText(page, t);
  const url = absoluteUrl(locale, pathOf(slug));
  const trail = [{ name: t.docs.sections.ui.title, url: absoluteUrl(locale, "/") }, ...(slug.length ? [{ name: own.title, url }] : [])];
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(trail)} />
      <JsonLd data={buildTechArticleJsonLd({ locale, title: own.title, description: own.description, url })} />
      <PageBody locale={locale} page={page} />
    </>
  );
}

/** The contents of a page on a phone: a navigation, where Fumadocs draws a second `<header>` of the document (axe:
    landmark-no-duplicate-banner). */
const tocPopover = (t: ReturnType<typeof getDictionary>) => ({ container: { role: "navigation", "aria-label": t.docs.chrome.onThisPage } });

async function PageBody({ locale, page }: { locale: Locale; page: Page }) {
  const t = getDictionary(locale);
  const { title, description } = pageText(page, t);
  const { component, foundation, domain } = page.data as ComponentPageData;

  // A component of the registry: generated from its code; an enrichment MDX, if any, becomes its notes.
  if (component) {
    const Notes = "body" in page.data ? page.data.body : undefined;
    return (
      <DocsPage tableOfContentPopover={tocPopover(t)} toc={componentToc(component, t, Boolean(Notes))}>
        <DocsTitle>{title}</DocsTitle>
        <DocsDescription>
          <InlineCode text={getRegistryItem(component).summary} />
        </DocsDescription>
        <DocsBody>
          <ComponentDoc name={component} locale={locale} notes={Notes && <Notes components={getMdxComponents(locale)} />} />
        </DocsBody>
      </DocsPage>
    );
  }

  // A functional domain (ADR-008 §7): what belongs, the owner rule, the budget and the entries.
  if (domain) {
    return (
      <DocsPage tableOfContentPopover={tocPopover(t)} toc={[{ title: t.docs.domainPage.entries, url: "#entries", depth: 2 }]}>
        <DocsTitle>{title}</DocsTitle>
        <DocsDescription>{description}</DocsDescription>
        <DocsBody>
          <DomainDoc domain={domain} locale={locale} />
        </DocsBody>
      </DocsPage>
    );
  }

  // A page laid out from the packages' data: typography, icons, brand marks, templates, the mobile parity.
  if (foundation) {
    const purpose = purposeOf(foundation);
    const templates = foundation === TEMPLATE_PAGE || purpose !== null;
    const foundationToc = () => {
      if (foundation === ICONS_PAGE) {return iconsToc(t);}
      if (templates) {return templatesToc(t, purpose ?? undefined);}
      return foundation === TYPOGRAPHY_PAGE ? typographyToc(t) : [];
    };
    const foundationBody = () => {
      if (foundation === ICONS_PAGE) {return <IconsDoc locale={locale} />;}
      if (templates) {return <TemplatesDoc locale={locale} purpose={purpose ?? undefined} />;}
      if (foundation === PLATFORMS_PAGE) {return <PlatformsDoc locale={locale} />;}
      if (foundation === MOBILE_PAGE) {return <MobileDoc locale={locale} />;}
      if (foundation === BRAND_PAGE) {return <BrandMarksDoc locale={locale} />;}
      return <TypographyDoc locale={locale} />;
    };
    const toc = foundationToc();
    return (
      <DocsPage tableOfContentPopover={tocPopover(t)} toc={toc} full={purpose !== null || foundation === MOBILE_PAGE}>
        <DocsTitle>{title}</DocsTitle>
        <DocsDescription>{description}</DocsDescription>
        <DocsBody>
          {foundationBody()}
        </DocsBody>
      </DocsPage>
    );
  }

  const MDX = page.data.body;
  return (
    <DocsPage tableOfContentPopover={tocPopover(t)} toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{title}</DocsTitle>
      <DocsDescription>{description}</DocsDescription>
      <DocsBody>
        <MDX components={getMdxComponents(locale)} />
      </DocsBody>
    </DocsPage>
  );
}
