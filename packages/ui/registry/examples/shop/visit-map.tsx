import { ShopFrame } from "@krizaka/ui/shop";
import { demoMap, demoSalon as shop } from "@krizaka/ui/shop/demo";
import { VisitSection } from "@krizaka/ui/shop/visit";

// Visit · map: hours, address and a call; on a phone the map waits behind a button.
export default function ShopVisitMap() {
  return (
    <ShopFrame>
      <VisitSection variant="map" title="Visit" hours={shop.hours} today="3" status={shop.status} hoursLabel="Hours" address={shop.address} phone={{ href: "tel:5145550110", label: shop.phone }} map={demoMap} />
    </ShopFrame>
  );
}
