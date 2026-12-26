import { ShopFrame } from "@krizaka/ui/shop";
import { VisitSection } from "@krizaka/ui/shop/visit";

const areas = [
  { name: "Saint-Henri", center: [-73.5895, 45.4775] as const, radiusMeters: 800 },
  { name: "Griffintown", center: [-73.5618, 45.4908] as const, radiusMeters: 600 },
  { name: "Pointe-Saint-Charles", center: [-73.5655, 45.4775] as const, radiusMeters: 900 },
];
const map = { label: "Carte des secteurs desservis", areas, language: "fr", caption: "Contours approximatifs.", showLabel: "Voir la carte", map: { brand: "folioviv" } } as const;

// Visit · map with the areas in words beside a small map of them. A phone reads the names and one button, and asks for no
// map file until it is pressed.
export default function ShopVisitAreas() {
  return (
    <ShopFrame>
      <VisitSection variant="map" title="Secteurs desservis" areas={areas.map((area) => area.name)} areasLabel="Quartiers desservis" hours={[]} status={{ open: false, label: "Fermé", detail: "ouvre lundi à 9 h" }} hoursLabel="Heures" map={map} />
    </ShopFrame>
  );
}
