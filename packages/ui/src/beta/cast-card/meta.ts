import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Cast card",
  summary: "A picture of one of the cast with its caption, and a mark on the picture that says it is not a person; `RoleCards` lays out who does what around such pictures.",
  status: "beta",
  trial: { screen: "agents.krizaka.com · home and method", issue: "krizaka-internal#8808", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "Present an assistant or a mascot by a generated picture, on a public page.",
  ],
  whenNotToUse: [
    { when: "A real person.", use: "profile-card" },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css`.",
    "`mark` is mandatory and short (“AI”); `markLabel` spells it out.",
    "The picture carries its own `alt`.",
  ],
  accessibility: {
    keyboard: [],
    notes: [
      "A figure and its caption; the mark is an abbreviation with its full words.",
      "In `RoleCards` each verb is a heading and the drawings are hidden from assistive technology.",
      "The caption stands on a dark veil: its contrast does not depend on the picture.",
    ],
  },
  related: ["profile-card", "mascots"],
  web: {
    imports: ["CastCard", "RoleCards", "Lantern"],
    examples: [
      { name: "cast", title: "One of the cast", description: "A picture, its mark, a name, a place and a line." },
      { name: "roles", title: "Who does what", description: "Four roles: the person on a night card, two pictures in the wide column." },
    ],
  },
} satisfies ComponentMeta;
