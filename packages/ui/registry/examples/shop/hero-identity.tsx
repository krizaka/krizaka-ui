import { buttonVariants } from "@krizaka/ui/button";
import { ShopFrame } from "@krizaka/ui/shop";
import { demoPhoto, demoWalker as shop } from "@krizaka/ui/shop/demo";
import { HeroSection } from "@krizaka/ui/shop/hero";

const cover = demoPhoto("pets-leash", "Des laisses accrochées près d'une porte de brique");

// Hero · identity: the photo is a band, no text on it. Then who, the open state, where, how much, when, and one action.
export default function ShopHeroIdentity() {
  return (
    <ShopFrame>
      <HeroSection
        variant="identity"
        title={shop.name}
        eyebrow={shop.trade}
        lead={shop.promise}
        cover={cover}
        status={shop.status}
        score={shop.score}
        answers={shop.answers}
        actions={<a href="#services" className={buttonVariants({ variant: "primary", size: "lg" })}>Réserver</a>}
      />
    </ShopFrame>
  );
}
