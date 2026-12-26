import { ShopFrame } from "@krizaka/ui/shop";
import { demoPets } from "@krizaka/ui/shop/demo";
import { ServicesSection } from "@krizaka/ui/shop/services";

const LONG = "Group walk to the park and the Lachine canal, 1 h";

// A long name wraps, it is never cut: the price stays on its first line, and the whole row is the link.
export default function ShopMenuLongNames() {
  const services = demoPets.services.map((s, i) => (i === 0 ? { ...s, name: LONG, popular: true } : s));
  return (
    <ShopFrame density="compact">
      <ServicesSection title="Services" services={services} chooseLabel="Choose" popularLabel="Popular" />
    </ShopFrame>
  );
}
