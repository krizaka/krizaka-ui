import { ShopFrame } from "@krizaka/ui/shop";
import { PoliciesSection } from "@krizaka/ui/shop/policies";

const steps = [
  { id: "pick", title: "Vous choisissez un service et une heure", details: "Les heures affichées sont les vraies places libres de Léa." },
  { id: "reminder", title: "Vous recevez un rappel par courriel", details: "Avant le rendez-vous, avec l'heure et le service." },
  { id: "report", title: "Après la sortie, un rapport", details: "Une photo de votre chien et un mot de Léa." },
];
const rules = [
  { id: "cancel", term: "Annulation", details: "Gratuite jusqu'à 24 h avant." },
  { id: "price", term: "Prix", details: "Affichés avant taxes." },
  { id: "window", term: "Réservation", details: "Jusqu'à 60 jours à l'avance." },
];

// What happens after booking, in three steps, beside the rules; one under the other on a phone.
export default function ShopPoliciesSteps() {
  return (
    <ShopFrame>
      <PoliciesSection variant="steps" title="Comment ça se passe" steps={steps} items={rules} />
    </ShopFrame>
  );
}
