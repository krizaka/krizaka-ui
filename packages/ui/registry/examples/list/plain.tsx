import { List } from "@krizaka/ui/list";

const promises = [
  { id: "read", title: "A person reads every change before it reaches the product, and nothing is merged while a check is red." },
  { id: "quote", title: "An answer without a source is not shown.", description: "You see the question, and that no passage answers it." },
  { id: "erase", title: "A file is erased thirty days after its last use.", meta: "30 days", href: "#retention" },
];

// `variant="plain"`: whole sentences between hairlines, at the reading size. No box, and nothing is ever cut.
export default function ListPlain() {
  return <List variant="plain" className="max-w-2xl" aria-label="What we promise" items={promises} getId={(p) => p.id} row={(p) => p} />;
}
