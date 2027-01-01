import type { ComponentMeta } from "../../meta";

export const meta = {
  title: "Gate lane",
  summary: "A lane with its checkpoints: the reader picks a case and sees how far it goes, which gate stops it, and why.",
  status: "beta",
  trial: { screen: "agents.krizaka.com · home; Kridoc · home", issue: "krizaka-internal#8666", owner: "ui-builder", reviewBy: "2027-03-20" },
  category: "blocks",
  domain: "page-blocks",
  platforms: "web",
  parity: { native: { status: "n/a", reason: "A block of a public site: the phone apps have no such page." }, desktop: "web" },
  whenToUse: [
    "Show what stops a mistake, a file or a request, and where.",
    "A demonstration on a public page, with cases the reader can try.",
  ],
  whenNotToUse: [
    { when: "The progress of a real task.", use: "stepper" },
    { when: "Files being checked for real.", use: "upload-queue" },
  ],
  bestPractices: [
    "Import `@krizaka/ui/beta.css` once, beside `blocks.css`.",
    "Three to six gates, one word or two each; five at most with `look=\"card\"`, where each name stands in its own column.",
    "A verdict in a few words, then one sentence that says what happens.",
    "`look=\"card\"` for a file or a request with a name and a journal; the rail for a landscape and a marker that travels.",
    "Give `start`, `destination` and `journal` only when they say something: nothing is drawn in their place.",
    "Mount `MotionObserver` once at the root of the page: it is what stills the mascot while the lane is out of view.",
    "With a `backdrop`, the lane is a night picture in both themes, and its verdict takes the colour of its lamp.",
    "A `keeper` above a gate and `where` / `says` on a case tell who stops it; a `CheckTable` on the page lights the line that stops the case shown.",
  ],
  accessibility: {
    keyboard: [{ keys: "Arrow keys", action: "Pick the previous or the next case." }, { keys: "Home / End", action: "Pick the first or the last case." }],
    notes: [
      "The lane is a drawing; the verdict is text, and it is announced once when the reader picks a case.",
      "It plays its cases once at most, with a pause button, and never again after a pick.",
      "Under `prefers-reduced-motion` the verdict is there at once.",
    ],
  },
  related: ["stepper", "upload-queue", "mascots"],
  web: {
    imports: ["GateLane", "LaneLandscape", "LaneSheet", "LaneTrain", "LANE_CASE_EVENT"],
    examples: [
      { name: "mistakes", title: "Try a mistake", description: "Six cases on a landscape, a small train as the marker." },
      { name: "file", title: "A file at its checks", description: "The file's card, its destination and the journal; the gates stand in a column on a phone." },
      { name: "card", title: "One card", description: "`look=\"card\"`: the choices over the checks, a stamp on the file, the verdict and the journal under them." },
    ],
  },
} satisfies ComponentMeta;
