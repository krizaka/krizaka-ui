import { buttonVariants } from "@krizaka/ui/button";
import { ShopFrame } from "@krizaka/ui/shop";
import { demoAdviser as shop } from "@krizaka/ui/shop/demo";
import { HeroSection } from "@krizaka/ui/shop/hero";

// With no photo and no logo, the band and the mark are the shop's initials in its accent: never a default picture.
export default function ShopHeroIdentityInitials() {
  return (
    <ShopFrame>
      <HeroSection
        variant="identity"
        title={shop.name}
        eyebrow={shop.trade}
        lead={shop.promise}
        status={shop.status}
        answers={shop.answers}
        actions={<a href="#services" className={buttonVariants({ variant: "primary", size: "lg" })}>Réserver</a>}
      />
    </ShopFrame>
  );
}
