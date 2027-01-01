import { org } from "@krizaka/org";
import { ProductLogo } from "@krizaka/ui";
import { SiteFooter } from "@krizaka/ui/site-footer";
import { siteFooterConfig } from "@krizaka/ui/site-footer/config";
import { familyLabels } from "@krizaka/ui/sites";

// The footer of a Krizaka site (java.krizaka.com): the site gives its own links, `@krizaka/org` gives the rest — the
// family, the company, the legal links, the accounts. In a server component, only the finished rows reach the browser.
const labels = familyLabels.en;
const config = siteFooterConfig(org, {
  labels,
  mark: ProductLogo,
  links: {
    label: "This library",
    items: [
      { label: "Changelog", href: "#changelog" },
      { label: "Source code", href: "https://github.com/krizaka/krizaka-java", external: true },
    ],
  },
  version: { href: "#releases" },
});

export default function SiteFooterFromOrg() {
  return <SiteFooter current="java" labels={labels} version="1.2.3" config={config} />;
}
