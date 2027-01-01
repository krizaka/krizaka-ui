// Pure: the whole footer of a site from the organisation's facts (`org` of `@krizaka/org`, krizaka-internal#8762). A server
// component calls it and hands the browser the finished rows, never the org's settings. Nothing about the family is typed here.
import { type ComponentType, createElement } from "react";

import type { MarkId } from "../marks/ProductLogo";
import type { FamilyLabels, OrgFacts, OrgFamilyEntry } from "../sites/sites";
import type { FooterFamily, FooterLink, FooterMember, SiteFooterConfig } from "./footer-config";

/** The facts the footer reads, each one required: a site built from an older `org` fails at the type check, never in silence. */
export type FooterOrg = Pick<OrgFacts, "footer"> & {
  company: { legalName: string; city: string; region?: string };
  links: NonNullable<OrgFacts["links"]>;
  family: readonly OrgFamilyEntry[];
};

/** What draws a member's mark: `ProductLogo`, given by the site, so that the footer itself ships no mark to an app that shows no family. */
export type FamilyMark = ComponentType<{ id: MarkId; size?: number; animated?: boolean; "aria-hidden"?: "true" }>;

/** The members that have a mark of their own. A record, so that a mark added to the library is a type error here until it is listed. */
const MARKS: Readonly<Record<MarkId, true>> = { krizaka: true, sovkora: true, verikora: true, folioviv: true, kridoc: true, agents: true };
const markOf = (id: string): MarkId | undefined => (Object.hasOwn(MARKS, id) ? (id as MarkId) : undefined);

/** What is public and still not a member to visit: the retired Krizaka Lab and the code's host. */
const NEVER_LISTED: ReadonlySet<string> = new Set(["lab", "motion", "github"]);

/** The family as the strip lists it, in the org's order. The blog's name is a common noun: the labels translate it. */
export function footerFamily(family: readonly OrgFamilyEntry[], labels: FamilyLabels, mark?: FamilyMark): FooterFamily {
  const member = ({ id, name, url }: OrgFamilyEntry): FooterMember => {
    const markId = mark && markOf(id);
    return { id, name: id === "blog" ? (labels.company?.blog ?? name) : name, href: url, ...(mark && markId ? { mark: createElement(mark, { id: markId, size: 20, animated: false, "aria-hidden": "true" }) } : {}) };
  };
  return { label: labels.family, members: family.filter((e) => !NEVER_LISTED.has(e.id)).map(member) };
}

export type SiteFooterOptions = {
  /** The family's words in the page's language (`familyLabels[locale]`): they also choose the language of the legal links. */
  labels: FamilyLabels;
  /** The site's own links, on one row under the family. */
  links?: { label: string; items: readonly FooterLink[] };
  /** The legal links, when they are the site's own pages. @default the org's, on krizaka.com */
  legalLinks?: readonly FooterLink[];
  /** Shows the version `SiteFooter` is given; the address is the release's page. */
  version?: { href?: string };
  /** Draws the marks of the family: `ProductLogo`. Without it the members are listed in words. */
  mark?: FamilyMark;
  /** Draws the family's strip. @default true */
  family?: boolean;
  /** The ids of the accounts to show. @default every account of the org */
  social?: readonly string[];
};

/** The footer of a site: the family, its own links, then the company's legal line and accounts, all from the org. */
export function siteFooterConfig(org: FooterOrg, { labels, links, legalLinks, version, mark, family = true, social }: SiteFooterOptions): SiteFooterConfig {
  const lang = labels.lang ?? "en";
  const { legalName, city, region } = org.company;
  return {
    label: links?.label ?? labels.family,
    columns: [],
    ...(family ? { family: footerFamily(org.family, labels, mark) } : {}),
    ...(links ? { links } : {}),
    legal: {
      legalName,
      city: region ? `${city} (${region})` : city,
      showVersion: version !== undefined,
      ...(version?.href ? { versionHref: version.href } : {}),
      links: legalLinks ?? org.footer.legal.map((l) => ({ label: l.label[lang], href: l.url[lang], external: true })),
    },
    social: org.links.social.filter((s) => !social || social.includes(s.id)).map((s) => ({ id: s.id, label: s.label, href: s.url })),
  };
}
