import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Setting history",
  summary: "Settings whose committed changes are written down: the name, what it was, what it is.",
  status: "beta",
  trial: { screen: "Folioviv \u00b7 home", issue: "krizaka-internal#8649", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "Show on a product's home that a change of a rule leaves a trace.",
  ],
  whenNotToUse: [
    { when: "The real settings of an account.", use: "settings-layout" },
    { when: "The history of a record in a product.", use: "list" },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css`.",
    "Give the values in the reader's words (`5 days`), never a bare number with no unit.",
    "Two or three settings at most: the list keeps four lines.",
  ],
  accessibility: {
    keyboard: [
      { keys: "Arrow keys, Home, End", action: "Moves the slider; each key press is a change." },
      { keys: "Space / Enter", action: "Turns the switch." },
    ],
    notes: [
      "A change of the reader is announced; the one the block makes by itself is not.",
      "The arrow is read as a word (`labels.to`).",
      "Under `prefers-reduced-motion` the line is there at once.",
    ],
  },
  related: ["slider", "switch", "settings-layout"],
  web: {
    imports: ["SettingHistory"],
    examples: [
      { name: "reminders", title: "Two settings", description: "A slider and a switch, one line already written." },
      { name: "card", title: "One card", description: "`look=\"card\"`: large values, the two ends of each range, and what is fixed beside them." },
    ],
  },
} satisfies ComponentMeta;
