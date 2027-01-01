import { CheckTable } from "@krizaka/ui/beta/check-table";
import { Mascot } from "@krizaka/ui/mascots";

const falcon = <Mascot bird="falcon" mood="welcome" tone="own" size={52} />;
const columns = [
  { id: "step", title: "Every step", when: "Before each command", media: falcon, lines: ["A dangerous command", "A secret shown on screen"] },
  { id: "hand-in", title: "Hand-in", when: "When the agent says “done”", media: falcon, lines: ["The ticket is named", "A proof for each promised result"] },
  { id: "github", title: "GitHub", when: "In a neutral place", lines: ["Every test", "The security analysis"] },
  { id: "person", title: "A person", when: "Before it even starts", person: true, lines: ["Money", "What cannot be undone"] },
];
const hits = { secret: { column: "step", line: 1 }, proof: { column: "hand-in", line: 1 }, money: { column: "person", line: 0 } };

// What each check looks at. With a GateLane on the page the line that stops its case lights up; here it is named.
export default function CheckTableChecks() {
  return <CheckTable label="What each check looks at" columns={columns} hits={hits} hit="proof" />;
}
