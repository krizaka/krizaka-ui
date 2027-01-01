import { ActionBar } from "@krizaka/ui/action-bar";
import { CtaPanel } from "@krizaka/ui/cta-panel";

// The last words of a page: a large title in the middle, one action under it.
export default function CtaPanelClosing() {
  return (
    <CtaPanel className="w-full max-w-4xl" align="center" title="Tell us which documents you receive.">
      <ActionBar label="Write" primaryFirst actions={[{ href: "https://www.krizaka.com/en/contact", label: "Contact us" }]} />
    </CtaPanel>
  );
}
