// Two fictional shops as a product resolves them for the base page, in French: a dog walker who comes to your door, a
// consultant with no photo at all. Their words are demo data: the library holds none.
import type { HeroAnswer } from "../hero/identity";
import type { ServedArea } from "../map-gate/area-view";
import type { ShopPolicy, ShopStep } from "../policies/policies";
import type { ShopService } from "../services/services";

type Status = { open: boolean; label: string; detail: string };
export type DemoPage = {
  name: string;
  trade: string;
  promise: string;
  status: Status;
  score?: { value: string; label: string; href: string };
  answers: HeroAnswer[];
  services: ShopService[];
  steps: ShopStep[];
  rules: ShopPolicy[];
  phone: { label: string; href: string };
};

const closed: Status = { open: false, label: "Fermé", detail: "ouvre lundi à 9 h" };
const rules: ShopPolicy[] = [
  { id: "cancel", term: "Annulation", details: "Gratuite jusqu'à 24 h avant." },
  { id: "price", term: "Prix", details: "Affichés avant taxes." },
  { id: "window", term: "Réservation", details: "Jusqu'à 60 jours à l'avance." },
];

/** A dog walker: the shop comes to the client, so it says where it goes. */
export const demoWalker: DemoPage & { areas: ServedArea[] } = {
  name: "Pattes de Saint-Henri",
  trade: "Promenade de chiens · à votre porte",
  promise: "Des promenades de quartier, avec une photo et un mot après chaque sortie.",
  status: closed,
  score: { value: "4,5", label: "8 avis vérifiés", href: "#avis" },
  answers: [
    { id: "where", term: "Où", value: "À votre porte", details: "Saint-Henri, Griffintown, Pointe-Saint-Charles" },
    { id: "much", term: "Combien", value: "Dès 18 $", details: "20 à 60 min" },
    { id: "when", term: "Quand", value: "lundi, 9 h 30", details: "Prochaine place libre" },
  ],
  services: [
    { id: "solo30", name: "Promenade solo 30 min", price: "22 $", duration: "30 min", capacity: "1 chien", description: "Un chien, une marcheuse, à son rythme.", href: "#solo30" },
    { id: "solo60", name: "Promenade solo 60 min", price: "35 $", duration: "60 min", capacity: "1 chien", description: "Une vraie sortie d'une heure pour les chiens qui ont de l'énergie à dépenser.", href: "#solo60" },
    { id: "group", name: "Promenade en groupe 60 min", price: "22 $", duration: "60 min", capacity: "jusqu'à 5 chiens", description: "De petites meutes de chiens qui s'entendent bien, au parc et le long du canal.", popular: true, href: "#group" },
    { id: "puppy", name: "Visite chiot 20 min", price: "18 $", duration: "20 min", capacity: "1 chiot", description: "Une courte visite pour les petits qui ne peuvent pas attendre : pipi, jeu et câlins.", href: "#puppy" },
  ],
  steps: [
    { id: "pick", title: "Vous choisissez un service et une heure", details: "Les heures affichées sont les vraies places libres de Léa." },
    { id: "reminder", title: "Vous recevez un rappel par courriel", details: "Avant le rendez-vous, avec l'heure et le service." },
    { id: "report", title: "Après la sortie, un rapport", details: "Une photo de votre chien et un mot de Léa." },
  ],
  rules,
  phone: { label: "514-555-0100", href: "tel:5145550100" },
  areas: [
    { name: "Saint-Henri", center: [-73.5866, 45.4772], radiusMeters: 900 },
    { name: "Griffintown", center: [-73.5618, 45.4908], radiusMeters: 600 },
    { name: "Pointe-Saint-Charles", center: [-73.5663, 45.4788], radiusMeters: 1000 },
  ],
};

/** A consultant: nothing to photograph, a first call for free. */
export const demoAdviser: DemoPage = {
  name: "Ferland Conseil",
  trade: "Conseil en stratégie numérique · travailleuse autonome",
  promise: "Un appel pour se connaître, puis des séances de travail avec un compte rendu écrit.",
  status: closed,
  answers: [
    { id: "where", term: "Où", value: "En visio ou en personne", details: "Mile End, Montréal" },
    { id: "much", term: "Combien", value: "Premier appel gratuit", details: "séances dès 150 $" },
    { id: "when", term: "Quand", value: "lundi, 9 h", details: "Prochaine place libre" },
  ],
  services: [
    { id: "call", name: "Appel découverte", price: "Gratuit", duration: "20 min", capacity: "en visio", description: "Vingt minutes pour comprendre votre besoin.", included: ["Pistes de travail"], popular: true, href: "#call" },
    { id: "session", name: "Séance de travail", price: "150 $", duration: "1 h", capacity: "en visio ou en personne", description: "Une heure de travail ensemble.", included: ["Compte rendu écrit"], href: "#session" },
    { id: "block", name: "Bloc de 3 heures", price: "400 $", duration: "3 h", capacity: "d'un seul tenant", description: "Pour un atelier ou un plan d'action.", included: ["Compte rendu écrit"], href: "#block" },
  ],
  steps: [
    { id: "call", title: "Un appel de 20 minutes, sans frais", details: "Vous expliquez votre besoin. Aucun engagement." },
    { id: "session", title: "Une séance de travail", details: "En visio ou en personne, puis un compte rendu écrit." },
    { id: "invoice", title: "Une facture détaillée", details: "Au cent près, avec la TPS et la TVQ." },
  ],
  rules,
  phone: { label: "514-555-0130", href: "tel:5145550130" },
};
