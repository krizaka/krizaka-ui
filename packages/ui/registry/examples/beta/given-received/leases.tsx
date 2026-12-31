import { GivenReceived, MarkedText, type PairExample } from "@krizaka/ui/beta/given-received";

const lease = "The tenant pays a deposit of two months. The rent is due on the first of the month. The landlord may enter at any time.";
const letter = "The rent goes from 1,200 to 1,260 on July 1. The tenant has one month to answer.";
const examples: PairExample[] = [
  {
    id: "lease",
    tab: "A lease",
    detail: "Lease, page 2",
    given: <MarkedText quotes={["a deposit of two months", "at any time"]}>{lease}</MarkedText>,
    verdict: "Two clauses to check.",
    count: "Three clauses read, one respected.",
    findings: [
      { verdict: "Not allowed", tone: "danger", title: "A deposit cannot be asked for.", reference: "Art. 12", text: "Only the first month may be paid in advance." },
      { verdict: "To check", tone: "warning", title: "A visit needs a notice.", reference: "Art. 31" },
    ],
    more: "And one note in the report.",
  },
  {
    id: "notice",
    tab: "A notice",
    detail: "Notice of increase",
    given: <MarkedText quotes={["one month to answer"]}>{letter}</MarkedText>,
    verdict: "Nothing to change.",
    count: "Two rules read, two respected.",
  },
];

// What was given on the left, what came back on the right; the second example is respected.
export default function GivenReceivedLeases() {
  return <GivenReceived label="Two documents, read" examples={examples} labels={{ given: "Given", received: "Received", respected: "Every rule read is respected." }} caption="Fictional documents, rules made up for the example." />;
}
