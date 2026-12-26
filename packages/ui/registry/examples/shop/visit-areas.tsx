import { ShopFrame } from "@krizaka/ui/shop";
import { demoMap, demoPets as shop } from "@krizaka/ui/shop/demo";
import { VisitSection } from "@krizaka/ui/shop/visit";

const map = { ...demoMap, label: "Map of the areas served", places: undefined };

// Visit · map with the areas in words: a phone reads the names and one button, and asks for no map file until it is pressed.
export default function ShopVisitAreas() {
  return (
    <ShopFrame>
      <VisitSection variant="map" title="Areas served" areas={["Saint-Henri", "Griffintown", "Pointe-Saint-Charles"]} areasLabel="Areas served" hours={shop.hours} status={shop.status} hoursLabel="Hours" map={map} />
    </ShopFrame>
  );
}
