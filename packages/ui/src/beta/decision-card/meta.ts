import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Decision card",
  summary: "A card on hold: nothing starts until a person says yes or no, and either can be taken back.",
  status: "beta",
  trial: { screen: "agents.krizaka.com · method", issue: "krizaka-internal#8666", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "Show on a public page that some decisions stay with a person.",
  ],
  whenNotToUse: [
    { when: "A real decision in a product.", use: "confirm-button" },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css`.",
    "The subject is one plain action; each state says what happens now.",
  ],
  accessibility: {
    keyboard: [{ keys: "Enter / Space", action: "Answers, or puts the card back on hold." }],
    notes: [
      "The new state is announced.",
      "The focus follows to the button that takes the answer back.",
    ],
  },
  related: ["confirm-button", "mascots"],
  web: {
    imports: ["DecisionCard"],
    examples: [
      { name: "on-hold", title: "A card on hold", description: "Yes, no, and back on hold." },
    ],
  },
} satisfies ComponentMeta;
