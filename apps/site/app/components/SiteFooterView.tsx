import { footerFor, org } from "@krizaka/org";
import { SiteFooter, SiteFooterLink } from "@krizaka/ui/site-footer";

import { loadReleases, releaseId } from "@/lib/changelog";
import { changelogHref } from "@/lib/changelog-link";
import { format, getDictionary, type Locale } from "@/lib/i18n";
import { packageVersion } from "@/lib/package-version";
import { localePath } from "@/lib/urls";

import { FamilyStrip } from "./FamilyStrip";

/** The footer of the boards, three rows on a desktop: the family, the library's own links, the legal line. What it says is the org's
    (`footer.sites.ui` of @krizaka/org): the source, the licence, the company, the legal links, the accounts. The company's number stays
    on the pages that must hold it. `wide`: on the documentation's width. */
export async function SiteFooterView({ locale, wide = false }: Readonly<{ locale: Locale; wide?: boolean }>) {
  const words = getDictionary(locale).site.footer;
  const { source, license, legal, social } = footerFor("ui");
  if (!source || !license) {throw new Error("@krizaka/org gives this site no source or no licence");}
  const notes = localePath(locale, "/changelog");
  const version = packageVersion("ui");
  const own = [
    { label: words.source, href: source },
    { label: format(words.licence, { licence: license }), href: `${source}/blob/main/LICENSE` },
    { label: words.notes, href: notes },
  ];
  return (
    <SiteFooter
      current="ui"
      variant={wide ? "docs" : "site"}
      version={version}
      className="kz-site-foot mt-auto border-t-0"
      config={{
        label: words.label,
        columns: [],
        legal: {
          legalName: org.company.legalName,
          city: org.company.city,
          showVersion: true,
          versionHref: changelogHref(notes, version, (await loadReleases()).map(releaseId)),
          links: legal.map((link) => ({ label: link.label[locale], href: link.url[locale], external: true })),
        },
        social: social.map((account) => ({ id: account.id, label: account.label, href: account.url })),
      }}
    >
      <FamilyStrip words={words} />
      <nav aria-label={words.library} className="col-span-full min-w-0">
        <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-0 p-0">
          {own.map((link) => (
            <li key={link.href}>
              <SiteFooterLink href={link.href} className="inline-flex min-h-11 min-w-11 items-center">
                {link.label}
              </SiteFooterLink>
            </li>
          ))}
        </ul>
      </nav>
    </SiteFooter>
  );
}
