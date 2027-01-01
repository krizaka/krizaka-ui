import { TicketSheet } from "@krizaka/ui/beta/ticket-sheet";

// What a ticket promises and where each promise stands: done, being done, refused, not started.
export default function TicketSheetSheet() {
  return (
    <TicketSheet
      className="max-w-sm"
      eyebrow="The ticket"
      tag="example"
      title="The welcome email leaves twice."
      note="A ticket promises a result. It arrives only if a proof shows it."
      rows={[
        { label: "Done when", value: "A new account gets one email.", state: "done" },
        { label: "The change", value: "A team is writing it.", state: "now" },
        { label: "The proof", value: "None. Nothing shows the result.", state: "refused" },
        { label: "The review", value: "Not yet.", state: "todo" },
      ]}
    />
  );
}
