import { ShopFrame } from "@krizaka/ui/shop";
import { demoWalker as shop } from "@krizaka/ui/shop/demo";
import { HeroSection } from "@krizaka/ui/shop/hero";

// A name of 41 characters wraps on a small phone: it is read whole, and nothing is wider than the screen.
export default function ShopHeroIdentityLongName() {
  return (
    <ShopFrame>
      <HeroSection variant="identity" title="Les Promenades du Canal de Lachine et Fils" eyebrow={shop.trade} lead={shop.promise} status={shop.status} answers={shop.answers} />
    </ShopFrame>
  );
}
