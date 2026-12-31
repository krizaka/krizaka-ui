import { type MapPlace, PlaceMap } from "@krizaka/ui/beta/place-map";

const places: MapPlace[] = [
  { id: "montreal", name: "Montréal", stage: "planned", status: "Planned place", detail: "Your files will be kept here when the service opens.", position: [-73.57, 45.5] },
  { id: "toronto", name: "Toronto", stage: "later", status: "Possible later", detail: "Another place in Canada.", position: [-79.38, 43.65], nameSide: "left" },
  { id: "paris", name: "Paris", stage: "later", status: "Possible later", detail: "For customers in France.", position: [2.35, 48.86], nameSide: "left" },
];

// Point at a place: its pin is marked, and the reverse. Nothing is chosen here.
export default function PlaceMapStorage() {
  return <PlaceMap places={places} />;
}
