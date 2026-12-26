import { ShopFrame } from "@krizaka/ui/shop";
import { ServicesSection } from "@krizaka/ui/shop/services";

const services = [
  { id: "call", name: "Appel découverte", price: "Gratuit", duration: "20 min", capacity: "en visio", description: "Vingt minutes pour comprendre votre besoin.", included: ["Pistes de travail"], popular: true, href: "#call" },
  { id: "session", name: "Séance de travail", price: "150 $", duration: "1 h", capacity: "en visio ou en personne", description: "Une heure de travail ensemble.", included: ["Compte rendu écrit"], href: "#session" },
  { id: "block", name: "Bloc de 3 heures", price: "400 $", duration: "3 h", capacity: "d'un seul tenant", description: "Pour un atelier ou un plan d'action.", included: ["Compte rendu écrit"], href: "#block" },
];

// Services · menu with what is included: an adviser has nothing to photograph, so the row says what the client leaves with.
export default function ShopMenuIncluded() {
  return (
    <ShopFrame>
      <ServicesSection title="Services et prix" groupBy="none" listLabel="Services" showIncluded services={services} chooseLabel="Choisir" popularLabel="Populaire" />
    </ShopFrame>
  );
}
