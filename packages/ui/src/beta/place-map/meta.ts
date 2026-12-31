import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Place map",
  summary: "A drawn map beside the list of its places, each planned or only possible later.",
  status: "beta",
  trial: { screen: "Kridoc \u00b7 home", issue: "krizaka-internal#8715", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "Say on a public page where something is, or could be, without loading a map.",
  ],
  whenNotToUse: [
    { when: "The reader moves, zooms or searches.", use: "map" },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css`.",
    "Say the stage in words (`status`): the pin only repeats it.",
    "Two pins close to each other take their names on opposite sides (`nameSide`); near the right edge, the name goes on the left.",
    "The picture goes from western Canada to western Europe; a place outside it stays in the list.",
  ],
  accessibility: {
    keyboard: [],
    notes: [
      "The map is hidden from a screen reader: the list says every place, its stage and its detail.",
      "Nothing is reached only by pointing: the mark links a line and its pin, which already carries the same name.",
      "Under `prefers-reduced-motion` no pin moves.",
    ],
  },
  related: ["map", "list"],
  web: {
    imports: ["PlaceMap"],
    examples: [
      { name: "storage", title: "Where documents are kept", description: "One planned place, two that are only possible later." },
    ],
  },
} satisfies ComponentMeta;
