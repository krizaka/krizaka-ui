import { buttonVariants } from "@krizaka/ui/button";
import { ShopFrame } from "@krizaka/ui/shop";
import { HeroSection } from "@krizaka/ui/shop/hero";

const answers = [
  { id: "where", term: "Où", value: "En visio ou en personne", details: "Mile End, Montréal" },
  { id: "much", term: "Combien", value: "Premier appel gratuit", details: "séances dès 150 $" },
  { id: "when", term: "Quand", value: "lundi, 9 h", details: "Prochaine place libre" },
];

// With no photo and no logo, the band and the mark are the shop's initials in its accent: never a default picture.
export default function ShopHeroIdentityInitials() {
  return (
    <ShopFrame>
      <HeroSection
        variant="identity"
        title="Ferland Conseil"
        eyebrow="Conseil en stratégie numérique · travailleuse autonome"
        lead="Un appel pour se connaître, puis des séances de travail avec un compte rendu écrit."
        status={{ open: false, label: "Fermé", detail: "ouvre lundi à 9 h" }}
        answers={answers}
        actions={<a href="#services" className={buttonVariants({ variant: "primary", size: "lg" })}>Réserver</a>}
      />
    </ShopFrame>
  );
}
