import { type DepartureRow, DeparturesBoard,type DepartureState } from "@krizaka/ui/beta/departures-board";

const at = (station: string, place: number, status: string, tone: DepartureState["tone"], why: string): DepartureState => ({ station, at: place, status, tone, why });
const write = at("Being written", 0.12, "On its way", "go", "A team of agents writes the change, in its own copy of the code.");
const check = at("The checks", 0.33, "At the check", "go", "Each result the ticket promised has to be shown, not told.");
const no = at("The checks", 0.33, "Refused, sent back", "no", "Refused: a proof is missing. It goes back to the team with what to fix.");
const fix = at("Being written", 0.12, "Being fixed", "go", "The team fixes it, then it meets the same checks again.");
const review = at("The review", 0.66, "Under review", "go", "An agent that did not write the change compares it with the ticket.");
const done = at("The official version", 1, "Accepted", "done", "Accepted: the change joins the official version.");
const wait = at("At the start", 0, "Waits for a person", "wait", "This cannot be undone. Nobody will do it for you.");
const rows: DepartureRow[] = [
  { titles: ["The welcome email leaves twice"], states: [write, write, no, fix, review, done], followsJourney: true, note: "It is the train of the scene above." },
  { titles: ["Add the PDF export", "Fix a broken link"], states: [write, check, review, done], from: 2 },
  { titles: ["Translate the home page"], states: [write, check, no, fix, check, review, done], from: 2 },
  { titles: ["Close the old accounts"], states: [wait] },
];

// Example tickets as trains. The board has no clock: it moves when the page's JourneyScene changes step.
export default function DeparturesBoardDepartures() {
  return <DeparturesBoard title="Departures" demo="Demonstration" columns={{ train: "Train", station: "Station", status: "State", track: "Track" }} rows={rows} foot="These tickets are examples. The real board will never show a private title." />;
}
