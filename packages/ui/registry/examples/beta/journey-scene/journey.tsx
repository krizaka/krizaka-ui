import { JourneyScene, type JourneySheet } from "@krizaka/ui/beta/journey-scene";

const says = (label: string, headline: string, who: string, words: string) => ({ label, headline, who, says: words });
const steps = {
  ticket: says("The ticket", "A ticket.", "The ticket", "The welcome email leaves twice."),
  write: says("The writing", "A team writes it.", "The team", "Found it. Writing the change."),
  refuse: says("The refusal", "Refused.", "The check", "No. Where is the proof?"),
  fix: says("The fix", "Fixed.", "The team", "Here it is: a test shows it."),
  review: says("The review", "Another one reviews.", "Another agent", "Reading it. This is not my code."),
  arrive: says("The arrival", "Accepted.", "The reviewer", "Good for me."),
};
const sheet: JourneySheet = {
  eyebrow: "The ticket",
  tag: "example",
  title: "The welcome email leaves twice.",
  note: "A ticket promises a result. It arrives only if a proof shows it.",
  rows: [
    { label: "Done when", todo: "", done: "A new account gets one email.", from: "ticket" },
    { label: "The change", todo: "Not written yet.", doing: "A team is writing it.", done: "Written by the team, in its own copy of the code.", from: "write" },
    { label: "The proof", todo: "Not asked yet.", refused: "None. Nothing shows the result.", done: "A test: 1 account created, 1 email received.", from: "fix" },
    { label: "The review", todo: "Not yet.", doing: "Under way, by an agent that did not write it.", doingAt: "review", done: "Accepted.", from: "arrive" },
  ],
};

// One change, from its ticket to the station, at night. It plays while it is in view; a step opens at a press.
export default function JourneySceneJourney() {
  return (
    <JourneyScene
      label="A change, from the ticket to the official version"
      steps={steps}
      change={{ title: "The email leaves twice", promise: "Promised: one email." }}
      marks={{ written: "written", proven: "proven", reviewed: "reviewed", refused: "Refused", accepted: "Accepted", missing: "No proof" }}
      boards={{ start: "The start", checks: "The checks", review: "The review", arrival: "The official version" }}
      sheet={sheet}
    />
  );
}
