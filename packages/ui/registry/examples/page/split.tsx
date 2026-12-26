import { List } from "@krizaka/ui/list";
import { Section } from "@krizaka/ui/page";

const LIMITS = [
  "It never signs a document for you.",
  "It does not give legal advice: it shows you the clause and where it is written.",
  "It reads French and English; a page in another language is set aside and said so.",
];

// `layout="split"`: the heading beside its content from 64rem (1 : 1.6), above it on a narrower window. The second section
// has no title: its `id` is the anchor of the section itself.
export default function PageSplit() {
  return (
    <div className="w-full">
      <Section id="limits" layout="split" spacing="sm" title="What it does not do" lead="Better read before than after.">
        <List variant="plain" aria-label="What it does not do" items={LIMITS} getId={(limit) => limit} row={(limit) => ({ title: limit })} />
      </Section>
      <Section id="note" spacing="sm" divider>
        <p className="text-body-md text-fg-secondary">These limits hold for every plan.</p>
      </Section>
    </div>
  );
}
