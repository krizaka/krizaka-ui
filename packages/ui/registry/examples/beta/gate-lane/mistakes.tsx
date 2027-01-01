import { GateLane, type LaneCase, LaneLandscape, LaneTrain } from "@krizaka/ui/beta/gate-lane";
import { Mascot } from "@krizaka/ui/mascots";

const falcon = <Mascot bird="falcon" mood="welcome" tone="own" size={52} />;
const gates = [
  { id: "step", label: "Every step", keeper: falcon },
  { id: "hand-in", label: "Hand-in", keeper: falcon },
  { id: "sending", label: "Sending", keeper: falcon },
  { id: "github", label: "GitHub" },
  { id: "review", label: "Review", keeper: <Mascot bird="owl" mood="welcome" tone="own" size={52} /> },
];
const no = <Mascot bird="falcon" mood="error" tone="own" size={84} />;
const cases: LaneCase[] = [
  { id: "secret", label: "A secret key on screen", gate: "step", outcome: "refused", where: "Who stops it: the check, at every step", title: "Stopped on the spot.", text: "The command is refused before it runs.", says: "“No. Use it without showing it.”", aside: no },
  { id: "proof", label: "A result without proof", gate: "hand-in", outcome: "refused", where: "Who stops it: the check, at hand-in", title: "Sent back to the team.", text: "The ticket promised a result. Nothing shows it.", says: "“Almost. Where is the proof?”", aside: no },
  { id: "test", label: "A failing test", gate: "github", outcome: "refused", where: "Who stops it: GitHub, where the tests run", title: "Blocked.", text: "While the test is red, nothing merges.", says: "“Not here. A test fails.”" },
  { id: "money", label: "A money matter", gate: "step", outcome: "pending", where: "Who stops it: a person, before the start", title: "It waits for someone.", text: "This ticket never starts by itself." },
];

// Pick a mistake: the train stops at the gate that refuses it, and its keeper says why. A CheckTable on the page follows.
export default function GateLaneMistakes() {
  return <GateLane label="Pick a mistake" gates={gates} cases={cases} marker={<LaneTrain />} backdrop={<LaneLandscape />} />;
}
