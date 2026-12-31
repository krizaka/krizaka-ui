import { type JourneyCheck, JourneyReading } from "@krizaka/ui/beta/journey-scene";

const checks: JourneyCheck[] = [
  { id: "step", title: "At every step.", text: "A dangerous command is refused before it runs.", verdict: "Not like that.", claim: "> printing the key to check.", who: "The check", answer: "> no. use it without showing it." },
  { id: "hand-in", title: "At hand-in.", text: "Each promised result has to be shown, not told.", verdict: "Show it.", claim: "> it’s done.", who: "The check", answer: "> almost. where is the proof?" },
  { id: "review", title: "At review.", text: "An agent that did not write the change reads it.", verdict: "Do it again.", claim: "> all green.", who: "Another agent", answer: "> the ticket also said the phone." },
  { id: "arrival", title: "And now it passes.", text: "The change joins the official version.", verdict: "Accepted.", claim: "> what now?", who: "Another agent", answer: "> nothing to add." },
];

// The panel stays in place; its signal and its words are those of the check being read.
export default function JourneySceneReading() {
  return <JourneyReading label="Where a change is checked" agent="The agent" checks={checks} />;
}
