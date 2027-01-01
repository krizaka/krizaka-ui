import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Departures board",
  summary: "A night board of example tickets as trains: the station, the state in words and the place on the track of each; it moves with the page’s `JourneyScene`.",
  status: "beta",
  trial: { screen: "agents.krizaka.com · home and method", issue: "krizaka-internal#8808", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "Under a `JourneyScene`, to show that many tickets travel the same road.",
  ],
  whenNotToUse: [
    { when: "Live data of a product.", use: "data-table" },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css`.",
    "`demo` is mandatory: the rows are examples and the board says so.",
    "Never a real or private title in `titles`.",
    "The row with `followsJourney` has one state for each of the six steps.",
  ],
  accessibility: {
    keyboard: [{ keys: "Tab / Shift+Tab", action: "Moves between the rows." }, { keys: "Enter / Space", action: "Picks a row and shows why it is there." }],
    notes: [
      "The state is written in words; the lamp and the train are decoration.",
      "It has no clock of its own: it rests when the scene is paused, out of view or under `prefers-reduced-motion`.",
      "The reason of the picked row is announced.",
    ],
  },
  related: ["data-table"],
  web: {
    imports: ["DeparturesBoard"],
    examples: [
      { name: "departures", title: "Example tickets on the road", description: "One row follows the scene, one waits for a person." },
    ],
  },
} satisfies ComponentMeta;
