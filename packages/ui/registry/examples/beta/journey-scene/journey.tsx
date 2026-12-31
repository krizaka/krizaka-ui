import { JourneyScene } from "@krizaka/ui/beta/journey-scene";

const steps = {
  ticket: { label: "The ticket", headline: "A ticket.", who: "The ticket", says: "> the cart total is wrong." },
  write: { label: "The writing", headline: "A team writes it.", who: "The team", says: "> found it. writing the change." },
  refuse: { label: "The refusal", headline: "Refused.", who: "The check", says: "> no. where is the proof?" },
  fix: { label: "The fix", headline: "Fixed.", who: "The team", says: "> here it is. a test shows it." },
  review: { label: "The review", headline: "Another one reviews.", who: "Another agent", says: "> reading it. this is not my code." },
  arrive: { label: "The arrival", headline: "Accepted.", who: "The reviewer", says: "> good for me." },
};

// One change, from its ticket to the station. It plays while it is in view; a step opens at a press.
export default function JourneySceneJourney() {
  return (
    <JourneyScene
      label="A change, from the ticket to the official version"
      steps={steps}
      change={{ title: "Fix the cart total", before: "total = price", after: "total = price × quantity", missing: "No test shows it", proven: "3 items, 3 counted" }}
      pointers={{ writer: "An agent", reviewer: "Another agent" }}
      boards={{ start: "The start", checks: "The checks", review: "The review", arrival: "The official version" }}
    />
  );
}
