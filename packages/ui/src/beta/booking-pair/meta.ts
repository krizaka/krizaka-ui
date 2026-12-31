import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Booking pair",
  summary: "The free times of a shop beside its agenda: a pressed time is taken, and its row lands at its place in the day.",
  status: "beta",
  trial: { screen: "Folioviv \u00b7 home", issue: "krizaka-internal#8649", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "Show on a product's home that a customer books alone and the shop sees it at once.",
  ],
  whenNotToUse: [
    { when: "A real booking.", use: "slot-picker" },
    { when: "The real day of a shop.", use: "agenda" },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css` and `motion.css` (the row's arrival).",
    "Six times at most, one or two of them taken from the start: a day that is really lived in.",
    "Say on the page that the shop is a demonstration; the block books nothing.",
    "`shows` takes one time by itself, once; `onTake` says who took it, for a mascot or a sentence beside the block.",
  ],
  accessibility: {
    keyboard: [
      { keys: "Arrow keys", action: "Moves between the free times." },
      { keys: "Space / Enter", action: "Takes the time; the focus goes to the next free one." },
    ],
    notes: [
      "The time the reader takes is announced; the one the block takes by itself is not.",
      "A taken time is struck out, disabled and read with `labels.taken`: never colour alone.",
      "Under `prefers-reduced-motion` the time is taken and its row is there at once.",
    ],
  },
  related: ["slot-picker", "agenda"],
  web: {
    imports: ["BookingPair"],
    examples: [
      { name: "salon", title: "A salon's day", description: "Six times, one already taken; the row lands between the two appointments of the day." },
    ],
  },
} satisfies ComponentMeta;
