import { StageTrack } from "@krizaka/ui/beta/stage-track";

const stages = [
  { key: "paid", label: "Paid", hint: "Waiting to be prepared" },
  { key: "packed", label: "Packed", count: 9, hint: "Ready for the courier" },
  { key: "sent", label: "On its way", hint: "With the courier" },
];
const items = [
  { id: "1041", stage: "paid", label: "Order 1041", tone: "info" as const, href: "#order-1041" },
  { id: "1038", stage: "paid", label: "Order 1038", tone: "warning" as const, href: "#order-1038", off: { mark: "‖", words: "One item is out of stock" } },
  { id: "1036", stage: "packed", label: "Order 1036", tone: "accent" as const, href: "#order-1036" },
  { id: "1035", stage: "packed", label: "Order 1035", tone: "accent" as const, href: "#order-1035" },
  { id: "1029", stage: "sent", label: "Order 1029", tone: "success" as const, href: "#order-1029" },
];

// Where each order stands: what is held says why, and a stage never says fewer than it holds.
export default function StageTrackOrders() {
  return <StageTrack aria-label="Orders of the day" stages={stages} items={items} end="Delivered" className="w-full" />;
}
