import { ActionBar } from "@krizaka/ui/action-bar";
import { DescriptionList } from "@krizaka/ui/description-list";
import { PageHero } from "@krizaka/ui/page-hero";

// `asideOn="after"`: title, lead, state, action, then what illustrates them — on a phone too, and in one column under
// 75rem. `status` says who can use the product today, in one plain sentence.
export default function PageHeroAsideAfter() {
  return (
    <PageHero
      className="w-full"
      backdrop="none"
      asideOn="after"
      title="Ask your documents a question"
      lead="Each answer quotes the sentence it comes from, with its page."
      status="Access is by invitation for now."
      aside={
        <DescriptionList
          layout="rows"
          aria-label="An answer"
          className="max-w-md"
          items={[
            { term: "Question", details: "When does the lease end?" },
            { term: "Answer", details: "On June 30, 2027.", hint: "Lease, page 4" },
          ]}
        />
      }
    >
      <ActionBar label="Next step" size="lg" primaryFirst actions={[{ href: "https://krizaka.com/en/contact", label: "Contact us" }]} />
    </PageHero>
  );
}
