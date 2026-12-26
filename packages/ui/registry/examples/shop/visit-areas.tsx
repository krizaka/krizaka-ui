import { ShopFrame } from "@krizaka/ui/shop";
import { demoWalker as shop } from "@krizaka/ui/shop/demo";
import { VisitSection } from "@krizaka/ui/shop/visit";

const map = { label: "Carte des secteurs desservis", areas: shop.areas, language: "fr", caption: "Contours approximatifs.", showLabel: "Voir la carte", map: { brand: "folioviv" } } as const;

// Visit · map with the areas in words beside a small map of them. A phone reads the names and one button, and asks for no
// map file until it is pressed.
export default function ShopVisitAreas() {
  return (
    <ShopFrame>
      <VisitSection variant="map" title="Secteurs desservis" areas={shop.areas.map((area) => area.name)} areasLabel="Quartiers desservis" hours={[]} status={shop.status} hoursLabel="Heures" map={map} />
    </ShopFrame>
  );
}
