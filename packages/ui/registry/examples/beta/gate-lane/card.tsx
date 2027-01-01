import { GateLane, type LaneCase, LaneSheet } from "@krizaka/ui/beta/gate-lane";
import { DescriptionList } from "@krizaka/ui/description-list";
import { Mascot } from "@krizaka/ui/mascots";

const gates = [
  { id: "size", label: "Size", hint: "Your limit, 1 to 100 MB" },
  { id: "type", label: "Real type", hint: "Read in the file, not in its name" },
  { id: "virus", label: "Antivirus", hint: "Every file, no exception" },
  { id: "seal", label: "Encryption", hint: "With the key of your account" },
];
const found = (...details: string[]) => <DescriptionList layout="inline" items={details.map((one, i) => ({ id: gates[i]!.id, term: gates[i]!.label, details: one }))} />;
const cases: LaneCase[] = [
  { id: "clean", label: "A lease", outcome: "accepted", title: "Accepted", text: "It joins your documents.", aside: <Mascot bird="falcon" mood="success" size={104} />, journal: found("33 KB, under the limit", "PDF, read in the file", "Nothing found", "Key of your account") },
  { id: "infected", label: "An infected invoice", gate: "virus", outcome: "refused", title: "Refused", text: "A virus was found. It does not join your documents.", aside: <Mascot bird="falcon" mood="error" size={104} />, journal: found("310 KB, under the limit", "PDF, read in the file", "A virus found") },
  { id: "doubt", label: "A doubt", gate: "virus", outcome: "pending", title: "On hold", text: "The answer could not be read: that is never a yes.", aside: <Mascot bird="falcon" mood="thinking" size={104} />, journal: found("201 KB, under the limit", "PDF, read in the file", "No readable answer") },
];
const end = (icon: React.ReactNode, title: string, detail: string) => (
  <span className="grid gap-1">
    {icon}
    <b className="mt-1 font-display">{title}</b>
    <span className="text-body-sm text-fg-secondary">{detail}</span>
  </span>
);

// One card: the choices, what goes in and its stamp, the checks on a line, where it goes, the verdict and what was found.
export default function GateLaneCard() {
  return (
    <GateLane
      look="card"
      label="Hand over a file"
      prompt="Hand over:"
      caption="Set apart, outside your documents"
      gates={gates}
      cases={cases}
      start={end(<LaneSheet />, "Lease, unit 4", "PDF · 33 KB")}
      destination={end(<LaneSheet />, "Your documents", "Encrypted, kept in Canada")}
    />
  );
}
