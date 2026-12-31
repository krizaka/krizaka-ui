import { DatedLine, type LineEntry } from "@krizaka/ui/beta/reading-line";

const entries: LineEntry[] = [
  { href: "#first", date: "December 12, 2026", dateTime: "2026-12-12", title: "The first check that said no", text: "What it refused, and what we changed." },
  { href: "#move", date: "December 22, 2026", dateTime: "2026-12-22", title: "We moved the factory in three days", text: "Someone was missing on the platform." },
  { href: "#night", date: "December 29, 2026", dateTime: "2026-12-29", title: "The first night", text: "What shipped, and what needed a person." },
];

// Links in the order they happened; the line fills to the one being read.
export default function ReadingLineDates() {
  return <DatedLine entries={entries} />;
}
