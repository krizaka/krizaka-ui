import { org } from "@krizaka/org";
import { render, screen, within } from "@testing-library/react";

import { ProductLogo } from "../marks/ProductLogo";
import { familyLabels } from "../sites";
import { axeViolations } from "../test/axe";
import { footerFamily, type FooterOrg, siteFooterConfig } from "./config";
import { SiteFooter } from "./index";

const MARKED = ["Krizaka", "Sovkora", "Verikora", "Folioviv", "Kridoc", "Krizaka Agents"];
const entry = (id: string, name: string, group: "krizaka" | "products" | "open-source" | "github") => ({ id, name, group, status: "development" as const, url: `https://${id}.example` });
const family = [
  entry("krizaka", "Krizaka", "krizaka"),
  entry("blog", "Blog", "krizaka"),
  entry("sovkora", "Sovkora", "products"),
  entry("verikora", "Verikora", "products"),
  entry("folioviv", "Folioviv", "products"),
  entry("kridoc", "Kridoc", "products"),
  entry("agents", "Krizaka Agents", "products"),
  entry("ui", "Krizaka UI", "open-source"),
  entry("java", "Krizaka Java", "open-source"),
  entry("lab", "Krizaka Lab", "open-source"),
  entry("github", "GitHub", "github"),
];
const facts: FooterOrg = { company: org.company, footer: org.footer, links: org.links, family };
const links = { label: "Cette bibliothèque", items: [{ label: "Journal", href: "/fr/changelog" }, { label: "Code source", href: "https://github.com/krizaka/krizaka-java", external: true }] };
const draw = () => render(<SiteFooter current="java" labels={familyLabels.fr} version="1.2.3" path="/fr/changelog" config={siteFooterConfig(facts, { labels: familyLabels.fr, mark: ProductLogo, links, version: { href: "/fr/releases" } })} />);

describe("the footer built from the org", () => {
  it("draws the family as a strip of marks, then the sites in words, the current one marked", async () => {
    const { container } = draw();
    const strip = screen.getByRole("navigation", { name: familyLabels.fr.family });
    const [marks, words] = within(strip).getAllByRole("list");
    expect(within(marks!).getAllByRole("listitem").map((li) => li.textContent)).toEqual(MARKED);
    expect(marks!.querySelectorAll("svg")).toHaveLength(MARKED.length);
    expect(within(words!).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Blogue", "Krizaka UI", "Krizaka Java"]);
    const here = within(words!).getByText("Krizaka Java");
    expect([here.tagName, here.getAttribute("aria-current")]).toEqual(["SPAN", "page"]);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("lists the whole family in words when the site gives no mark", () => {
    render(<SiteFooter current="java" config={siteFooterConfig(facts, { labels: familyLabels.fr })} />);
    const strip = screen.getByRole("navigation", { name: familyLabels.fr.family });
    expect(within(strip).getAllByRole("list")).toHaveLength(1);
    expect(strip.querySelector("svg")).toBeNull();
  });

  it("never lists the retired lab nor the code's host", () => {
    expect(footerFamily(family, familyLabels.en).members.map((m) => m.id)).not.toEqual(expect.arrayContaining(["lab"]));
    expect(footerFamily(family, familyLabels.en).members.map((m) => m.id)).not.toEqual(expect.arrayContaining(["github"]));
  });

  it("draws the site's own links on one named row, the internal ones through the router", () => {
    const Router = (props: React.ComponentProps<"a">) => <a data-router="" {...props} />;
    render(<SiteFooter current="java" linkAs={Router} path="/fr/changelog" config={siteFooterConfig(facts, { labels: familyLabels.fr, links })} />);
    const row = within(screen.getByRole("navigation", { name: links.label }));
    expect(row.getByRole("link", { name: "Journal" }).getAttribute("data-router")).toBe("");
    expect(row.getByRole("link", { name: "Journal" }).getAttribute("aria-current")).toBe("page");
    expect(row.getByRole("link", { name: "Code source" }).getAttribute("data-router")).toBeNull();
  });

  it("says the company, the legal links and the accounts of the org, in the page's language", () => {
    const { legal, social } = siteFooterConfig(org, { labels: familyLabels.fr });
    expect(legal).toMatchObject({ legalName: org.company.legalName, showVersion: false });
    expect(legal.city).toContain(org.company.city);
    expect(legal.links).toEqual(org.footer.legal.map((l) => ({ label: l.label.fr, href: l.url.fr, external: true })));
    expect(social).toEqual(org.links.social.map((s) => ({ id: s.id, label: s.label, href: s.url })));
  });

  it("lets a site keep its own legal pages, choose its accounts and list no other site", () => {
    const own = [{ label: "Privacy", href: "/en/privacy" }];
    const config = siteFooterConfig(org, { labels: familyLabels.en, legalLinks: own, social: [], family: false });
    expect(config.legal.links).toBe(own);
    expect(config.social).toEqual([]);
    expect(config.family).toBeUndefined();
  });

  it("links the company's home once: in the strip, or beside the legal line without it", () => {
    const { unmount } = draw();
    expect(screen.getAllByRole("link", { name: "Krizaka" })).toHaveLength(1);
    unmount();
    render(<SiteFooter current="java" config={siteFooterConfig(facts, { labels: familyLabels.fr, family: false })} />);
    expect(screen.getAllByRole("link", { name: "Krizaka" })).toHaveLength(1);
  });

  it("gives every link of its rows a 44 px target", () => {
    draw();
    for (const link of screen.getAllByRole("link")) {
      expect(`${link.className} ${link.parentElement!.className}`, link.textContent!).toMatch(/(?<![:\w-])min-h-11|\[&_a\]:min-h-11/);
    }
    const strip = screen.getByRole("navigation", { name: familyLabels.fr.family });
    for (const link of within(strip).getAllByRole("link")) {
      expect(link.className).toContain("lg:min-h-11");
    }
  });
});
