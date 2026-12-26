// Story data (never published): the three example shops of the base page, as a product resolves them. Fictional names, prices and words.
import type { OpeningDay } from "@krizaka/ui/opening-hours";

import { adviserWords, type ShopWords, walkerWords } from "./base-page-words";
import { demoPhoto } from "./demo";
import type { ShopPhoto } from "./frame";
import type { ShopGalleryPhoto } from "./gallery";
import type { MapGateProps } from "./map-gate";
import type { ReviewsSectionProps } from "./reviews";
import type { ShopMember } from "./team";

export type BaseShop = ShopWords & {
  cover: ShopPhoto;
  photos: ShopGalleryPhoto[];
  hours: OpeningDay[];
  nextTime: string;
  price: string;
  closing: string;
  areas?: { name: string }[];
  areasLead?: string;
  address?: string;
  map?: MapGateProps;
  ownerTitle?: string;
  owner?: { name: string; role: string };
  bio?: string;
  reviews?: Pick<ReviewsSectionProps, "summary" | "reviews">;
  team?: ShopMember[];
};

const DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
const week = (open: string, closedFrom: number): OpeningDay[] => DAYS.map((label, i) => ({ id: String(i + 1), label, hours: i >= closedFrom ? "Fermé" : open }));
const summary = (scoreText: string, count: number, score: number) => ({
  score, count, distribution: [0, 0, 1, 2, count - 3] as [number, number, number, number, number],
  scoreText, countText: `sur 5 · ${count} avis vérifiés, laissés après un rendez-vous`, summaryText: `${scoreText} sur 5, ${count} avis vérifiés`, starText: (stars: number, n: number) => `${stars} étoiles : ${n} avis`,
});
const review = (id: string, author: string, service: string, rating: number, text: string) => ({ id, author, service, rating, ratingText: `${rating} sur 5`, text, date: "novembre 2026", dateTime: "2026-11" });

export const walker: BaseShop = {
  ...walkerWords,
  cover: demoPhoto("pets-canal", "Deux chiens couchés dans l'herbe, au bord du canal"),
  photos: [
    { id: "ball", photo: demoPhoto("pets-ball", "Un chien qui saute pour attraper une balle, au parc en automne") },
    { id: "leaves", photo: demoPhoto("pets-leaves", "Un petit chien qui court dans les feuilles mortes") },
    { id: "stairs", photo: demoPhoto("pets-stairs", "Un chien assis dans un escalier extérieur") },
  ],
  hours: week("9 h – 18 h", 5),
  nextTime: "lundi, 9 h 30",
  price: "Dès 18 $ · 20 à 60 min",
  closing: "Annulation gratuite jusqu'à 24 h avant.",
  map: { label: "Carte des secteurs desservis", areas: walkerWords.areas, language: "fr", caption: "Contours approximatifs. Le code postal fait foi.", showLabel: "Voir la carte", map: { brand: "folioviv" } },
  areasLead: "Léa vient chercher votre chien chez vous, dans ces trois quartiers.",
  ownerTitle: "Qui vient chez vous",
  owner: { name: "Léa", role: "Promeneuse et propriétaire" },
  bio: "Je m'appelle Léa et je promène les chiens de Saint-Henri, de Griffintown et de la Pointe-Saint-Charles. Après chaque sortie, vous recevez une photo et un mot.",
  reviews: {
    summary: summary("4,5", 8, 4.5),
    reviews: [
      review("r1", "Camille T.", "Promenade en groupe 60 min", 5, "Rex rentre fatigué et heureux, et le petit mot après la promenade fait vraiment plaisir."),
      review("r2", "Antoine V.", "Promenade en groupe 60 min", 4, "Très fiable. Les promenades en groupe se remplissent vite, réservez tôt."),
    ],
  },
};

export const salon: BaseShop = {
  name: "Salon Cèdre et Ciseaux",
  trade: "Salon de coiffure · sur rendez-vous",
  promise: "Coupes, couleur et soins de la barbe, avec la personne de votre choix.",
  status: walkerWords.status,
  score: { value: "4,7", label: "38 avis vérifiés", href: "#avis" },
  answers: [
    { id: "where", term: "Où", value: "2400, rue Notre-Dame Ouest", details: "Saint-Henri, Montréal" },
    { id: "much", term: "Combien", value: "Dès 25 $", details: "20 min à 3 h" },
    { id: "when", term: "Quand", value: "mardi, 9 h", details: "Prochaine place libre" },
  ],
  services: [
    { id: "short", name: "Coupe courte", price: "45 $", duration: "30 min", description: "Ciseaux ou tondeuse, finition au rasoir.", href: "#short" },
    { id: "blow", name: "Coupe et brushing", price: "75 $", duration: "1 h", description: "Une coupe sur mesure et un brushing qui tient.", popular: true, href: "#blow" },
    { id: "beard", name: "Taille de barbe", price: "25 $", duration: "20 min", description: "Contours et serviette chaude.", href: "#beard" },
    { id: "colour", name: "Couleur complète", price: "160 $", priceFrom: "dès", duration: "2 h 30", description: "Le prix est confirmé à la consultation.", href: "#colour" },
  ],
  steps: [
    { id: "pick", title: "Vous choisissez un service et une heure", details: "Les heures affichées sont les vraies places libres du salon." },
    { id: "reminder", title: "Vous recevez un rappel par courriel", details: "Avant le rendez-vous, avec l'heure et le service." },
    { id: "come", title: "On vous attend au salon", details: "Vous payez sur place, après le service." },
  ],
  rules: walkerWords.rules,
  phone: { label: "514-555-0110", href: "tel:5145550110" },
  cover: demoPhoto("salon-cover", "La vitrine du salon un soir d'hiver, une lumière chaude sur la rue de brique"),
  photos: [
    { id: "mirror", photo: demoPhoto("salon-mirror", "Un miroir rond et une guirlande lumineuse sur un mur de brique") },
    { id: "basin", photo: demoPhoto("salon-basin", "Un bac de lavage sous une lampe suspendue") },
    { id: "station", photo: demoPhoto("salon-station", "Un poste de coiffage devant la rue sous la pluie") },
  ],
  hours: week("9 h – 20 h", 6),
  nextTime: "mardi, 9 h",
  price: "Dès 25 $ · 20 min à 3 h",
  closing: "Annulation gratuite jusqu'à 24 h avant.",
  address: "2400, rue Notre-Dame Ouest, Montréal",
  map: { label: "Où est le salon", places: [{ position: [-73.5776, 45.4826], label: "Salon Cèdre et Ciseaux" }], language: "fr", showLabel: "Voir la carte", map: { brand: "folioviv" } },
  reviews: {
    summary: summary("4,7", 38, 4.7),
    reviews: [
      review("r1", "Nadia F.", "Coupe et brushing", 5, "Le meilleur brushing du quartier, tout simplement. Réservé en deux touches."),
      review("r2", "Léo P.", "Couleur complète", 5, "On m'a écouté sans me pousser. Le prix était celui annoncé."),
    ],
  },
  team: [{ id: "e", name: "Éric", role: "Coupes et barbe" }, { id: "k", name: "Karim", role: "Coupes" }, { id: "j", name: "Jade", role: "Couleur" }],
};

const INCLUDED: Record<string, string[]> = {
  call: ["Écoute du besoin", "Pistes de travail"],
  session: ["Séance en visio ou en personne", "Compte rendu écrit"],
  block: ["Atelier ou plan d'action", "Compte rendu écrit"],
};

export const adviser: BaseShop = {
  ...adviserWords,
  services: adviserWords.services.map((service) => ({ ...service, included: INCLUDED[service.id] })),
  cover: demoPhoto("salon-station", "Une table de travail près d'une fenêtre, la rue sous la pluie"),
  photos: [],
  hours: week("9 h – 17 h", 4),
  nextTime: "lundi, 9 h",
  price: "Premier appel gratuit · séances dès 150 $",
  closing: "Le premier appel est gratuit et sans engagement.",
  ownerTitle: "Avec qui vous travaillez",
  owner: { name: "Camille", role: "Consultante indépendante" },
  bio: "Une consultante qui travaille à son compte. Chaque séance est facturée au cent près, avec la TPS et la TVQ détaillées.",
};
