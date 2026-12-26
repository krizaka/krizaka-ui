import { ShopFrame } from "@krizaka/ui/shop";
import { HeroSection } from "@krizaka/ui/shop/hero";

// A long name, its first word alone wider than a small phone: it is read whole, and nothing is wider than the screen.
export default function ShopHeroIdentityLongName() {
  return (
    <ShopFrame>
      <HeroSection variant="identity" title="Promenadescaninesducanaldelachine et Fils" eyebrow="Promenade de chiens · à votre porte" status={{ open: false, label: "Fermé", detail: "ouvre lundi à 9 h" }} answers={[{ id: "much", term: "Combien", value: "Dès 18 $", details: "20 à 60 min" }]} />
    </ShopFrame>
  );
}
