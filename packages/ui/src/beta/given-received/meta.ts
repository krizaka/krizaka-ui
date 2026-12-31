import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Given, received",
  summary: "One real example: what was given with its passages marked, and what came back; up to four examples in tabs.",
  status: "beta",
  trial: { screen: "Verikora \u00b7 home", issue: "krizaka-internal#8654", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "Show on a product's home what it answers to a real document, without a video.",
  ],
  whenNotToUse: [
    { when: "The visitor touches the lines of one document and reads an answer for each.", use: "clause-demo" },
    { when: "Findings in the product itself.", use: "list" },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` and `@krizaka/ui/product-page.css` once, beside `blocks.css`.",
    "Pass the recorded result of a real run, and say in the caption its day and that the document is fictional.",
    "A quote is taken word for word from the text: one that is not there marks nothing.",
  ],
  accessibility: {
    keyboard: [
      { keys: "Arrow keys, Home, End", action: "Changes the example." },
    ],
    notes: [
      "A document in another language says so (`givenLang`).",
      "\u201cRespected\u201d is said in words, not by the colour alone.",
      "Under `prefers-reduced-motion`, and before any press, the marks are already drawn.",
      "Without a script the first example is whole.",
    ],
  },
  related: ["clause-demo", "product-page", "tabs"],
  web: {
    imports: ["GivenReceived", "MarkedText"],
    examples: [
      { name: "leases", title: "Two documents", description: "Two findings, then a document that is respected." },
      { name: "single", title: "One example", description: "No tab, a document in its own language." },
    ],
  },
} satisfies ComponentMeta;
