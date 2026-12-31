import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "StageTrack",
  summary: "Several items along one line of named stages: where each one stands, how many there are, and what left the line under its stage with the reason in words.",
  status: "beta",
  trial: { screen: "the console of the factory · the trains", issue: "krizaka-internal#7128", owner: "ui-builder", reviewBy: "2027-03-25" },
  category: "data-display",
  domain: "data-display",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "It answers a wide screen's question, everything at once; an app shows one item's steps with the native Stepper." }, desktop: "web" },
  whenToUse: ["Changes on their way to a release, orders through their states, jobs through a pipeline.", "When what is blocked, and why, must be seen beside what moves."],
  whenNotToUse: [
    { when: "The steps of one job.", use: "stepper" },
    { when: "Records to sort, filter and page.", use: "data-table" },
  ],
  bestPractices: [
    "Give each stage's true `count` when `items` holds only the first ones: the head never says less than there is.",
    "Say why an item is `off` in a few words (« waits for a check »); the dot's colour only repeats it.",
    "Wrap an item with `renderItem` to add a hover card; keep the drawn element inside.",
  ],
  accessibility: {
    keyboard: [{ keys: "Tab", action: "Each item with an `href` is a link, in the order of the stages." }],
    notes: ["Each stage is a list named by its label and its count.", "The mark of an item off the line is decorative; its words are read.", "Nothing in it moves. In a narrow place the stages stack."],
  },
  related: ["stepper", "agenda"],
  web: {
    imports: ["StageTrack", "summaryText"],
    examples: [{ name: "orders", title: "Orders of the day", description: "Three stages to « Delivered », one order off the line with its reason, and a stage that holds more than it shows." }],
  },
} satisfies ComponentMeta;
