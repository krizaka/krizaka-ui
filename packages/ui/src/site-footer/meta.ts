import type { ComponentMeta } from "../meta";

export const meta = {
  title: "Site footer",
  summary:
    "The footer of every Krizaka site and app, compact: at most three lines on a desktop. The site's own links, the family grouped inline (names from `org.family`; shown on krizaka.com, opt-in elsewhere), then the signature, version, legal links and the host's controls.",
  status: "beta",
  category: "navigation",
  domain: "navigation-shell",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A site's footer; an app has none." }, desktop: { status: "n/a", reason: "A public site's page, not a window of the Mac app." } },
  whenToUse: [
    "The bottom of every page of every Krizaka site — www, blog, ui., java., ts., lab. (`tone=\"cahier\"`) and the products' sites (`tone=\"product\"`): pass `org` from `@krizaka/org`, so every name, address, signature and legal link is the org's.",
    "`variant=\"docs\"` — under documentation pages: the same three lines on the documentation's width.",
    "`variant=\"app\"` — inside a signed-in product or an admin console: the last line only (signature, version, legal), rendered once by the layout.",
    "`config` — the footer as the app's admin configured it (`FooterSettings` in `@krizaka/settings`, resolved by `resolveFooterSettings`): at most four columns of at most six links, then one legal line `legalName · city`, the version when `showVersion`, the legal links, the org's socials. `footerSettingsProblems` is the admin form's validation.",
    "A Krizaka site — `config={siteFooterConfig(org, { labels, mark: ProductLogo, links, version })}` from `@krizaka/ui/site-footer/config` (server-safe): the family's strip with its marks, the site's own links on one row, then the company's legal line and accounts, all from `@krizaka/org`. The site types its own links, nothing else.",
    "`FamilyFooter` — every site of the family (www, blog, the products' pages, kridoc., agents., ui., lab., java., ts., rust.): pass `footer={footerFor(siteId)}` (`@krizaka/org` ≥ 1.11.0) and `contact={org.contact.page}`; five rows under one `<footer>` (family · the four accounts · source, licence, version, release notes · company and legal links · signature line), each group a labelled `<nav>`; `kind=\"company\"|\"developer\"` changes row C only, `company={org.company}` fills row D. The library never fetches.",
    "`variant=\"hosted\"` — under a page a platform hosts for its customer (a shop on Folioviv): one line, the customer's `legal` links then `madeWith` (« Page faite avec Folioviv · Comment cette page est faite »); no family, no signature, no version. Pair it with `PlatformBar` above.",
    "With `MarketingLayout`'s `footer` slot, under a bar of `@krizaka/ui/nav-bar` with `NavBar.Family`.",
  ],
  whenNotToUse: [
    { when: "Twice on one page: a page that already sits under a layout's footer renders none of its own (one `contentinfo` per page).", use: "page" },
    { when: "To list the family in the bar.", use: "nav-bar" },
  ],
  bestPractices: [
    "Pass `org` (`org` of `@krizaka/org`): the family's names come from `org.family` — the company « Krizaka », products by their own name, libraries « Krizaka <X> » — and the signature is `org.footer.line`. Never type a family name or the legal line in a site.",
    "One or two own groups (`SiteFooter.Column` + `SiteFooter.Link`), a handful of links: what a reader looks for at the bottom (docs, pricing, download, source). Never a link the family line already holds — another site, the story, the blog, contact.",
    "Pass the version the site runs (`version`, `env=\"DEV\"` on a dev environment) and the language switch and theme toggle in `controls`.",
    "The company's enterprise number (NEQ) is never in a footer: it stays on krizaka.com's about and legal pages.",
    "With `config`, name the company once: the legal line is the publisher's identity; no « A Technologies Krizaka company » beside it, no column that repeats the bar, no newsletter form, no package version, no development host.",
    "The company's accounts are the org's (`org.links.social`; with `config`, the ids the admin picked, resolved by `resolveFooterSettings`): each is drawn as its icon from `@krizaka/icons` (`instagram`) beside the legal links, never typed in a site. An account with no glyph stays a text link.",
    "Pass the words translated: `labels={familyLabels[locale]}` from `@krizaka/ui/sites`.",
  ],
  accessibility: {
    keyboard: [],
    notes: [
      "A `footer` landmark; the family is a `nav` named by `labels.family`, each group a list named by its heading.",
      "On a phone each family group is a native `<details>` (keyboard and screen readers for free, 44 px targets); on a desktop it stays open as one line.",
      "The current site says `aria-current=\"true\"` and “You are here” to screen readers; a status is written, never only a colour.",
      "A social account is a link named by the account (« Instagram », written for screen readers) around a decorative icon; it opens in a new tab (`rel=\"noopener noreferrer\"`), shows the 2 px focus ring and only changes colour on hover.",
      "The marks are decorative: every site's name is written beside its mark.",
    ],
  },
  related: ["sites", "nav-bar"],
  web: {
    imports: ["FamilyFooter", "SiteFooter", "SiteFooterColumn", "SiteFooterLink", "siteFooterConfig", "footerFamily", "resolveFooterSettings", "footerSettingsProblems", "FOOTER_LIMITS"],
    examples: [
      { name: "product", title: "A product", description: "www.verikora.com: its links on one line, the family on the second, then the org's line, `DEV · v1.2.3`, the legal links and the language switch." },
      { name: "company", title: "The company (Cahier)", description: "www.krizaka.com, `tone=\"cahier\"`: no own links needed, the family and the signature line." },
      { name: "app", title: "In a signed-in app", description: "`variant=\"app\"`: one slim line — the org's line, `DEV · v1.2.3`, the legal links." },
      { name: "configured", title: "Configured by the admin", description: "`config` from the app's settings: three columns (the product, help, by Krizaka), then `Technologies Krizaka Inc. · Montréal (Québec)`, `v1.2.3`, the legal links and GitHub." },
      { name: "from-org", title: "A site, from the org", description: "`siteFooterConfig(org, …)`: the family with its marks, this site in plain text, its own links on one row, then the legal line, the version, the legal links and the accounts." },
      { name: "socials", title: "With the company's accounts", description: "`org.links.social` of `@krizaka/org`: Instagram drawn as its icon at the end of the last line, named « Instagram » for screen readers." },
      { name: "family", title: "A developer site (from the org JSON)", description: "`FamilyFooter` with `footerFor(\"ui\")` of `@krizaka/org`: the site's own links, the family, then five rows: the family, the four accounts, source · licence · version · release notes, the company and its legal links, the signature line." },
      { name: "every-site", title: "Every site of the family", description: "One footer for every site id of the org — the company, the blog, the products (coming-soon pages included), Kridoc, the developer sites: the same family columns, legal line and accounts from `footerFor(id)`; `kind` changes row C only — a developer site always adds the source code, the licence, the version and the release notes." },
      { name: "hosted", title: "A hosted page", description: "`variant=\"hosted\"`: the shop's legal links and « Page faite avec Folioviv · Comment cette page est faite » on one line." },
      { name: "docs", title: "Under documentation", description: "`variant=\"docs\"`: the same three lines on the documentation's width." },
      { name: "open-source-fr", title: "Open source, in French", description: "ui.krizaka.com in French, `tone=\"cahier\"`: « Une entreprise de Technologies Krizaka · Fait à Montréal », the version of the packages." },
    ],
  },
} satisfies ComponentMeta;
