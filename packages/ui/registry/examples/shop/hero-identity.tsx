import { buttonVariants } from "@krizaka/ui/button";
import { ShopFrame } from "@krizaka/ui/shop";
import { demoPhoto } from "@krizaka/ui/shop/demo";
import { HeroSection } from "@krizaka/ui/shop/hero";

const cover = demoPhoto("pets-leash", "Des laisses accrochées près d'une porte de brique");
const answers = [
  { id: "where", term: "Où", value: "À votre porte", details: "Saint-Henri, Griffintown, Pointe-Saint-Charles" },
  { id: "much", term: "Combien", value: "Dès 18 $", details: "20 à 60 min" },
  { id: "when", term: "Quand", value: "lundi, 9 h 30", details: "Prochaine place libre" },
];

// Hero · identity: the photo is a band, no text on it. Then who, the open state, where, how much, when, and one action.
export default function ShopHeroIdentity() {
  return (
    <ShopFrame>
      <HeroSection
        variant="identity"
        title="Pattes de Saint-Henri"
        eyebrow="Promenade de chiens · à votre porte"
        lead="Des promenades de quartier, avec une photo et un mot après chaque sortie."
        cover={cover}
        status={{ open: false, label: "Fermé", detail: "ouvre lundi à 9 h" }}
        score={{ value: "4,5", label: "8 avis vérifiés", href: "#avis" }}
        answers={answers}
        actions={<a href="#services" className={buttonVariants({ variant: "primary", size: "lg" })}>Réserver</a>}
      />
    </ShopFrame>
  );
}
