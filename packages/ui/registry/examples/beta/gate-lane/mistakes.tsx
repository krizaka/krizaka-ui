import { GateLane, type LaneCase, LaneLandscape, LaneTrain } from "@krizaka/ui/beta/gate-lane";
import { Mascot } from "@krizaka/ui/mascots";

const gates = [
  { id: "step", label: "Every step" },
  { id: "hand-in", label: "Hand-in" },
  { id: "sending", label: "Sending" },
  { id: "github", label: "GitHub" },
  { id: "review", label: "Review" },
];
const no = <Mascot bird="falcon" mood="error" tone="own" size={104} />;
const cases: LaneCase[] = [
  { id: "secret", label: "A secret key on screen", gate: "step", outcome: "refused", title: "Stopped on the spot.", text: "The command is refused before it runs.", aside: no },
  { id: "proof", label: "A result without proof", gate: "hand-in", outcome: "refused", title: "Sent back to the team.", text: "The ticket promised a result. Nothing shows it.", aside: no },
  { id: "test", label: "A failing test", gate: "github", outcome: "refused", title: "Blocked.", text: "While the test is red, nothing merges.", aside: no },
  { id: "money", label: "A money matter", gate: "step", outcome: "pending", title: "It waits for a person.", text: "This ticket never starts by itself." },
];

// Pick a mistake: the train stops at the gate that refuses it.
export default function GateLaneMistakes() {
  return <GateLane label="Pick a mistake" gates={gates} cases={cases} marker={<LaneTrain />} backdrop={<LaneLandscape />} />;
}
