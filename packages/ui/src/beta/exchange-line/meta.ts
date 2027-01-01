import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Exchange line",
  summary: "The places where a rule waits, down a dotted line: what is said there, what is answered, and the verdict.",
  status: "beta",
  trial: { screen: "agents.krizaka.com · home and method", issue: "krizaka-internal#8808", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "A method told as refusals: one short exchange for each place.",
  ],
  whenNotToUse: [
    { when: "Steps the reader has to do.", use: "stepper" },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css`.",
    "Six exchanges or fewer; the last one may pass (`passed`).",
    "Say near the list that the exchanges are written for the example.",
  ],
  accessibility: {
    keyboard: [],
    notes: [
      "An ordered list with a heading for each place; the verdict is written in words.",
      "Nothing moves.",
    ],
  },
  related: ["stepper", "mascots"],
  web: {
    imports: ["ExchangeLine"],
    examples: [
      { name: "exchanges", title: "Where a rule waits", description: "Two refusals and one that passes." },
    ],
  },
} satisfies ComponentMeta;
