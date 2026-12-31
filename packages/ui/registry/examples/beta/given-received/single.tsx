import { GivenReceived, MarkedText } from "@krizaka/ui/beta/given-received";

// One example: no tab. The document keeps its own language.
export default function GivenReceivedSingle() {
  return (
    <GivenReceived
      label="A lease, read"
      labels={{ given: "Given", received: "Received", respected: "Respected." }}
      examples={[
        {
          id: "lease",
          tab: "A lease",
          detail: "Bail, page 2",
          givenLang: "fr",
          given: <MarkedText quotes={["un dépôt de deux mois"]}>Le locataire verse un dépôt de deux mois.</MarkedText>,
          verdict: "One clause to check.",
          count: "One clause read.",
          findings: [{ verdict: "Not allowed", tone: "danger", title: "A deposit cannot be asked for.", reference: "Art. 12" }],
        },
      ]}
    />
  );
}
