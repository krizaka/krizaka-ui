import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Word marks",
  summary: "What a pen adds to words: a zigzag under the one that carries a title, a stroke through the claims a page refuses to make.",
  status: "beta",
  trial: { screen: "agents.krizaka.com · all three pages", issue: "krizaka-internal#8666", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "Underline the one word that carries the main title.",
    "List the sentences a page does not say, with the reason.",
  ],
  whenNotToUse: [
    { when: "Any emphasis in a paragraph." },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css`.",
    "One zigzag a page.",
    "Mount `MotionObserver` for the strokes to be written as they are reached; without it they are there.",
  ],
  accessibility: {
    keyboard: [],
    notes: [
      "The zigzag is decoration.",
      "A struck claim is said to be struck, in words, by `struckLabel`.",
    ],
  },
  related: ["page-hero", "motion"],
  web: {
    imports: ["Zigzag", "StruckClaims"],
    examples: [
      { name: "title", title: "A title and its word", description: "The zigzag under the last words of a title." },
      { name: "claims", title: "What the page does not say", description: "Claims struck, each with its reason." },
    ],
  },
} satisfies ComponentMeta;
