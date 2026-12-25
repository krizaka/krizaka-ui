import { DescriptionList } from "@krizaka/ui/description-list";

// `layout="rows"`: a name then its sentence, between hairlines — questions, facts, properties. Beside each other when the
// list has the room for both, one above the other on a phone.
export default function DescriptionListRows() {
  return (
    <DescriptionList
      layout="rows"
      aria-label="Questions"
      className="max-w-3xl"
      items={[
        { term: "Who can read my files?", details: "The people you invite, and nobody else. Each reading is written in a journal you can open." },
        { term: "How long are they kept?", details: "Thirty days after the last use, then they are erased.", hint: "You can shorten it in the settings." },
        { term: "Where are they?", details: "On servers in Quebec." },
      ]}
    />
  );
}
