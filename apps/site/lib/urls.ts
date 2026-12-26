/* The addresses of ui.krizaka.com — one place, pure (no React, no filesystem), shared by the sidebar, the written docs'
   links, the sitemap and tests/urls.test.mjs.

     /                          Krizaka UI — what it is, the catalogue
     /installation, /theming    get started
     /foundations/<page>        tokens · typography · icons · motion · navigation · layouts · brand-marks · cahier-site · shop-presets
     /components                the catalogue: every component, filters, live previews
     /domains/<domain>          one page per functional domain (ADR-008 §3): what belongs, the owner rule, the budget, the entries
     /components/<name>         one page per component of the registries (@krizaka/ui, @krizaka/charts)
     /templates                 every template; /templates/<intent> one intent
     /packages/<package>        the packages without UI: tailwind · intl · i18n · query · realtime · push · app-config · config
     /platforms                 web · mobile · desktop: the parity matrix, how to install each
     /mobile                    the React Native parity: what differs from the web

   Each page lives under its language: /en/components/button, /fr/components/button. The addresses above, without a language, were the
   English ones until krizaka-internal#8111: each still leads to its /en page, `/` to the reader's language (lib/redirects.ts).

   The documentation used to live on www.krizaka.com/docs/ui (and /{en,fr}/docs/ui/…): `pathOfLegacySlug` maps every
   old address to its new one. krizaka.com answers its old URLs with a 308 to that address (the same rule, copied in
   krizaka-com lib/ui-redirects.ts and tested there). */

export const SITE_URL = "https://ui.krizaka.com";

/** The live demo of Krizaka UI Builder: the bar and the home hero both link here. */
export const BUILDER_PATH = "/builder";

/** The install guide: the home hero's one primary action leads here. */
export const GET_STARTED_PATH = "/installation";

export const GET_STARTED_PAGES = ["installation", "theming"] as const;
export const FOUNDATION_PAGES = ["tokens", "typography", "icons", "motion", "navigation", "layouts", "brand-marks", "cahier-site", "shop-presets"] as const;
export const PACKAGE_PAGES = ["tailwind", "intl", "i18n", "query", "realtime", "push", "app-config", "config"] as const;

/** The slug without its leading and trailing slashes (a loop: no regular expression on a path). */
function trimSlashes(value: string): string {
  let start = 0;
  let end = value.length;
  while (start < end && value[start] === "/") {start++;}
  while (end > start && value[end - 1] === "/") {end--;}
  return value.slice(start, end);
}

/** The path (no locale) of a page of the old /docs/ui, by its slug there (`""` for /docs/ui itself). */
export function pathOfLegacySlug(slug: string): string {
  const clean = trimSlashes(slug);
  if (clean === "") {return "/";}
  if ((GET_STARTED_PAGES as readonly string[]).includes(clean)) {return `/${clean}`;}
  if ((FOUNDATION_PAGES as readonly string[]).includes(clean)) {return `/foundations/${clean}`;}
  if ((PACKAGE_PAGES as readonly string[]).includes(clean)) {return `/packages/${clean}`;}
  if (clean === "mobile") {return "/mobile";}
  if (clean === "platforms") {return "/platforms";}
  if (clean === "templates" || clean === "screens") {return "/templates";}
  if (clean.startsWith("templates-")) {return `/templates/${clean.slice("templates-".length)}`;}
  return `/components/${clean}`;
}

/** A path of the site in a locale: /en/… or /fr/…, the home included. */
export function localePath(locale: string, path: string): string {
  return `/${locale === "fr" ? "fr" : "en"}${path === "/" ? "" : path}`;
}

/** The path without its language, as `localePath` takes it: `/en/components/button` → `/components/button`. */
export function barePath(path: string): string {
  return path.replace(/^\/(?:en|fr)(?=\/|$)/, "") || "/";
}

/**
 * A link written in a doc, in the reader's language: an absolute path of this site (`/components/button`) gets the
 * locale; an old `/docs/ui/…` link is mapped to its new address; anything else (another site, an anchor) is left as is.
 */
export function resolveDocHref(href: string | undefined, locale: string): string | undefined {
  if (!href || !href.startsWith("/") || href.startsWith("//")) {return href;}
  const [pathPart, hash = ""] = href.split("#");
  const legacy = /^\/docs\/ui(?:\/(.*))?$/.exec(pathPart);
  const path = legacy ? pathOfLegacySlug(legacy[1] ?? "") : pathPart;
  const suffix = hash ? `#${hash}` : "";
  return `${localePath(locale, path)}${suffix}`;
}

/** The address of a component's page. */
export const componentPath = (locale: string, name: string) => localePath(locale, `/components/${name}`);

/** The address of a page as the static host serves it (one folder per page: a trailing slash), for a plain `<a>`; Next's `Link` adds
    the slash itself. */
export const servedPath = (locale: string, path: string) => localePath(locale, path).replace(/\/?$/, "/");

/** The absolute address of a page as the static host serves it. */
export const absoluteUrl = (locale: string, path: string) => `${SITE_URL}${servedPath(locale, path)}`;

/** The address of a domain's page (ADR-008 §3). */
export const domainPath = (locale: string, domain: string) => localePath(locale, `/domains/${domain}`);
