import { type MapPlace, PlaceMap } from "@krizaka/ui/beta/plain-figures";

const places: [MapPlace, MapPlace, MapPlace] = [
  { title: "Those who decide", text: "the goal, the tickets" },
  { title: "Krizaka Agents", text: "who does what, and what gets through" },
  { title: "GitHub", text: "the code, the tests" },
];

// It replaces no one: it stands between those who decide and the tools they already have.
export default function PlainFiguresPlaces() {
  return <PlaceMap places={places} helpers={["The coding agent", "The quality analysis"]} />;
}
