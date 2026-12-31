import { Badge } from "@krizaka/ui/badge";
import { GateLane, type LaneCase } from "@krizaka/ui/beta/gate-lane";
import { Mascot } from "@krizaka/ui/mascots";

const gates = [
  { id: "type", label: "Type" },
  { id: "virus", label: "Virus" },
  { id: "readable", label: "Readable" },
];
const cases: LaneCase[] = [
  { id: "clean", label: "A signed lease", outcome: "accepted", title: "Filed.", text: "The three checks passed: the file joins the folder.", aside: <Mascot bird="falcon" mood="success" tone="own" size={96} />, journal: <p>Checked, then filed under “Leases”.</p> },
  { id: "infected", label: "An infected file", gate: "virus", outcome: "refused", title: "Refused.", text: "It never reached the folder.", aside: <Mascot bird="falcon" mood="error" tone="own" size={96} />, journal: <p>Refused at the virus check. The sender was told.</p> },
];

// What goes in, its checks, where it goes. On a phone the checks stand one under the other.
export default function GateLaneFile() {
  return <GateLane label="Pick a file" gates={gates} cases={cases} phone="column" start={<Badge>lease.pdf</Badge>} destination={<Badge>Your folder</Badge>} />;
}
