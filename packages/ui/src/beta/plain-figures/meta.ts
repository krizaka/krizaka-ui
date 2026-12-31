import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Plain figures",
  summary: "Two small figures of a method page: notices that fade while one stays, and who stands before, in the middle and after.",
  status: "beta",
  trial: { screen: "agents.krizaka.com · method", issue: "krizaka-internal#8666", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "Show that a notification goes and an alert stays (`FadingNotices`).",
    "Place a product between the people before it and the tools after it (`PlaceMap`).",
  ],
  whenNotToUse: [
    { when: "Real notifications.", use: "alert" },
    { when: "Architecture, with more than three places." },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css`.",
    "Three or four notices, one kept.",
    "Short words: a name and what it holds.",
    "Mount `MotionObserver` once at the root of the page: what travels between the places then waits to be reached. Without it, it has already run.",
  ],
  accessibility: {
    keyboard: [],
    notes: [
      "Both are lists of real words, in the order they are read.",
      "A faded notice loses its frame, not its contrast.",
      "What travels between the places goes once, in under five seconds, then rests: no pause button is needed.",
    ],
  },
  related: ["alert"],
  web: {
    imports: ["FadingNotices", "PlaceMap"],
    examples: [
      { name: "notices", title: "What stays", description: "Three notices fade, one is taken on." },
      { name: "places", title: "Who stands where", description: "A product in the middle, its helpers under it." },
    ],
  },
} satisfies ComponentMeta;
