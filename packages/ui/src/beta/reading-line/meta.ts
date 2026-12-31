import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Reading line",
  summary: "Rows on a line that fills as they are read: who does what, or links with their dates.",
  status: "beta",
  trial: { screen: "agents.krizaka.com · home and proof", issue: "krizaka-internal#8666", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "Name the roles of a process in the order the work meets them (`RoleLine`).",
    "A few dated links that tell a story in order (`DatedLine`).",
  ],
  whenNotToUse: [
    { when: "The history of one object, with its actors.", use: "activity-feed" },
    { when: "Steps the reader must do.", use: "stepper" },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css`.",
    "One verb by role. One role refuses: the line turns red there.",
    "Mark at most one role with `refuses`.",
  ],
  accessibility: {
    keyboard: [{ keys: "Tab", action: "Moves to each link of the dated line." }],
    notes: [
      "An ordered list of real headings and links; the line is a drawing.",
      "It follows the scroll, it never moves the text or holds the page.",
      "Under `prefers-reduced-motion` the colours change with no transition.",
    ],
  },
  related: ["activity-feed", "list", "stepper"],
  web: {
    imports: ["RoleLine", "DatedLine", "PersonFace"],
    examples: [
      { name: "roles", title: "Who does what", description: "A small page goes down the line with the reader." },
      { name: "dates", title: "Dated links", description: "The line fills to the entry being read." },
    ],
  },
} satisfies ComponentMeta;
