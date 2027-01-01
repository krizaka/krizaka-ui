import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Journey scene",
  summary: "The journey of one change through a drawn night: refused at a gate, corrected, reviewed, accepted; the ticket’s sheet beside it follows each step.",
  status: "beta",
  trial: { screen: "agents.krizaka.com · home and method", issue: "krizaka-internal#8808", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "A home that shows its product's one gesture as a story, with no video.",
  ],
  whenNotToUse: [
    { when: "The steps of a real task of the reader.", use: "stepper" },
    { when: "Captures of a product, one per step.", use: "step-showcase" },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css`.",
    "Once a page, at the top: it is the picture of the page, not an ornament.",
    "Every word is yours, short: a headline of one to four words, one line said.",
    "Say near it that the scene is drawn and its case an example.",
    "The landscape is a file of its own, fetched when the scene comes near the screen.",
    "Another block of the page follows the scene by the `kz:journey-step` event (`JOURNEY_STEP_EVENT`), as `DeparturesBoard` does.",
  ],
  accessibility: {
    keyboard: [{ keys: "Tab / Shift+Tab", action: "Moves between the six steps and the pause button." }, { keys: "Enter / Space", action: "Opens the step, pauses or plays." }],
    notes: [
      "The picture is hidden from assistive technology; the whole story is an ordered list in the text.",
      "The words of each step come out of the one who says them on a wide screen, and are a line under the picture on a phone.",
      "Nothing runs when paused, out of view or in a hidden tab.",
      "Under `prefers-reduced-motion`, one still picture: each step is opened by hand and shown at its end.",
    ],
  },
  related: ["mascots", "step-showcase", "stepper", "retro-tv"],
  web: {
    imports: ["JourneyScene", "JOURNEY_STEPS", "JOURNEY_STEP_EVENT"],
    examples: [
      { name: "journey", title: "The journey of a change", description: "Six steps that play by themselves, each opened by its button." },
      { name: "home", title: "A home that shows its gesture", description: "Template: the journey as the first screen of a landing page." },
    ],
  },
} satisfies ComponentMeta;
