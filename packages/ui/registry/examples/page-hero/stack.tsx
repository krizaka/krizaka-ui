import { ActionBar } from "@krizaka/ui/action-bar";
import { Facts } from "@krizaka/ui/page";
import { PageHero } from "@krizaka/ui/page-hero";

// `stack`: what follows the lead goes in a column (the actions, then the facts), instead of one wrapping row.
export default function PageHeroStack() {
  return (
    <PageHero className="w-full" backdrop="none" stack title="Krizaka UI" lead="The components every Krizaka product is made of.">
      <ActionBar label="Start" primaryFirst actions={[{ href: "#install", label: "Install" }, { href: "#components", label: "Components" }]} />
      <Facts items={[{ label: "Apache-2.0" }, { label: "React 19" }, { label: "Light and dark" }]} />
    </PageHero>
  );
}
